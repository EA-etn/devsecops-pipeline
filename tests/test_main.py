from fastapi.testclient import TestClient

from app.main import app

client = TestClient(app)


def test_root():
    r = client.get("/")
    assert r.status_code == 200
    assert "message" in r.json()


def test_health():
    r = client.get("/health")
    assert r.status_code == 200
    assert r.json() == {"status": "ok"}


def test_info():
    r = client.get("/info")
    assert r.status_code == 200
    assert {"hostname", "node", "arch", "version", "time"} <= r.json().keys()


def test_metrics():
    client.get("/")
    r = client.get("/metrics")
    assert r.status_code == 200
    assert "http_requests_total" in r.text


BROWSER = {"accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8"}


def test_root_json_for_programs():
    """curl, el tráfico sintético y los tests siguen recibiendo JSON."""
    r = client.get("/")
    assert r.headers["content-type"].startswith("application/json")
    assert r.json()["message"] == "Hola desde demo-api"
    assert "Accept" in r.headers["vary"]


def test_root_html_for_browsers():
    r = client.get("/", headers=BROWSER)
    assert r.status_code == 200
    assert r.headers["content-type"].startswith("text/html")
    assert "Accept" in r.headers["vary"]
    assert "{{" not in r.text  # todas las marcas sustituidas
    assert 'data-place="cloud"' in r.text or 'data-place="home"' in r.text


def test_page_has_strict_csp():
    csp = client.get("/", headers=BROWSER).headers["content-security-policy"]
    assert "default-src 'self'" in csp
    assert "script-src 'self'" in csp
    assert "frame-ancestors 'none'" in csp


def test_page_shows_node_escaped(monkeypatch):
    """El nombre del nodo llega a la página escapado: nunca se inyecta HTML."""
    monkeypatch.setenv("NODE_NAME", "<script>x</script>")
    page = client.get("/", headers=BROWSER).text
    assert "<script>x</script>" not in page
    assert "&lt;script&gt;x&lt;/script&gt;" in page


def test_static_assets():
    for path in (
        "/static/demolab.css",
        "/static/demolab.js",
        "/static/logos/argocd.svg",
        "/static/fonts/plus-jakarta-sans-800.woff2",
    ):
        assert client.get(path).status_code == 200, path
