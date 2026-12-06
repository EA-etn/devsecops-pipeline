# demolab: la página de demo-api

Lo que ve un navegador al abrir `/` (los programas siguen recibiendo JSON). Un recorrido
interactivo, en inglés y español, por el proyecto: una visita, cómo llega un cambio, qué pasa si
una máquina falla y qué es público o privado. Las escenas 2–4 son simulaciones explicativas.

| Archivo | Qué es |
|---|---|
| `index.html` | La página. `app/main.py` sustituye `{{VERSION}}`, `{{NODE}}`, `{{PLACE}}` y `{{PLACE_ICON}}` (escapados) |
| `demolab.css`, `demolab.js` | Estilos y animaciones, sin dependencias. Aparte del HTML para poder usar una CSP sin scripts en línea |
| `logos/` | Logos oficiales a color: [devicon](https://github.com/devicons/devicon) (MIT) y Trivy (su repositorio). Las marcas son de sus dueños |
| `fonts/` | Plus Jakarta Sans y JetBrains Mono (SIL Open Font License, en `OFL-*.txt`) |
| `og.png` | Vista previa al compartir el enlace (1280×640) |

Solo muestra el nombre del nodo que sirvió la página y si está en casa o en la nube: nada de IPs,
dominios internos ni versiones del software. No carga nada de fuera (sin CDN, sin Google Fonts,
sin analítica).
