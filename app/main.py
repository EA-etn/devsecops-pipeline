"""API mínima para practicar Docker, CI/CD, Kubernetes y GitOps."""

import html
import os
import platform
import random
import socket
from datetime import UTC, datetime
from pathlib import Path

from fastapi import FastAPI, Request
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from prometheus_fastapi_instrumentator import Instrumentator

APP_VERSION = os.getenv("APP_VERSION", "dev")


# Chaos engineering: fracción de peticiones que responden 500 a propósito (0 = desactivado).
# Sirve para comprobar que las alertas del SLO saltan con un fallo real. Nunca afecta a
# /health (las probes siguen pasando y Kubernetes no reinicia los pods) ni a /metrics.
def chaos_rate(value: str) -> float:
    """Convierte CHAOS_ERROR_RATE en una fracción entre 0 y 1."""
    return min(max(float(value), 0.0), 1.0)


CHAOS_ERROR_RATE = chaos_rate(os.getenv("CHAOS_ERROR_RATE", "0"))
CHAOS_EXCLUDED = {"/health", "/metrics"}

app = FastAPI(title="demo-api", version=APP_VERSION)


# Se registra ANTES que el Instrumentator: así queda por dentro y los 500 provocados se
# cuentan en http_requests_total igual que un error de verdad.
@app.middleware("http")
async def chaos(request: Request, call_next):
    path = request.url.path
    if CHAOS_ERROR_RATE and path not in CHAOS_EXCLUDED and random.random() < CHAOS_ERROR_RATE:
        return JSONResponse({"detail": "chaos: error provocado"}, status_code=500)
    return await call_next(request)


# Expone /metrics en formato Prometheus: peticiones, latencias y códigos de estado
Instrumentator(excluded_handlers=["/health", "/metrics"]).instrument(app).expose(
    app, include_in_schema=False
)


# --- Página demolab: un recorrido interactivo por el proyecto para quien entra con un navegador.
# La misma dirección "/" sigue devolviendo JSON a los programas (curl, el tráfico sintético, los
# tests): se decide por la cabecera Accept. Todo se sirve desde la imagen, sin servicios externos.
STATIC_DIR = Path(__file__).parent / "static"
PAGE_TEMPLATE = (STATIC_DIR / "index.html").read_text(encoding="utf-8")

# Lo que ve el visitante: solo el nombre del nodo y si está en casa o en la nube. Nada de IPs.
HOME_ARCHS = {"aarch64", "arm64"}

# La página no carga nada de fuera: CSP estricta. 'unsafe-inline' solo en estilos, por los
# atributos style="--c:…" que dan color a cada bloque.
PAGE_HEADERS = {
    "Content-Security-Policy": (
        "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; "
        "img-src 'self'; font-src 'self'; connect-src 'self'; "
        "base-uri 'none'; form-action 'none'; frame-ancestors 'none'"
    ),
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Vary": "Accept",
}


def wants_html(request: Request) -> bool:
    """True si quien pregunta es un navegador (pide text/html antes que JSON)."""
    accept = request.headers.get("accept", "")
    return "text/html" in accept and "application/json" not in accept.split(",")[0]


def render_page() -> str:
    arch = platform.machine()
    place = "home" if arch in HOME_ARCHS else "cloud"
    values = {
        "{{VERSION}}": APP_VERSION,
        "{{NODE}}": os.getenv("NODE_NAME", "unknown"),
        "{{PLACE}}": place,
        "{{PLACE_ICON}}": "raspberrypi.svg" if place == "home" else "cloud.svg",
    }
    page = PAGE_TEMPLATE
    for key, value in values.items():
        page = page.replace(key, html.escape(value, quote=True))
    return page


app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


@app.get("/", response_model=None)
def root(request: Request) -> dict | HTMLResponse:
    if wants_html(request):
        return HTMLResponse(render_page(), headers=PAGE_HEADERS)
    body = {"message": "Hola desde demo-api", "version": APP_VERSION}
    return JSONResponse(body, headers={"Vary": "Accept"})


@app.get("/health")
def health() -> dict:
    """Endpoint de salud para Docker HEALTHCHECK, Kubernetes probes, etc."""
    return {"status": "ok"}


@app.get("/info")
def info() -> dict:
    """Qué réplica responde: pod (hostname), nodo de Kubernetes y arquitectura de CPU."""
    return {
        "hostname": socket.gethostname(),
        "node": os.getenv("NODE_NAME", "unknown"),
        "arch": platform.machine(),
        "version": APP_VERSION,
        "time": datetime.now(UTC).isoformat(),
    }
