"""Enlaces cortos con seguimiento para Instagram y TikTok.

Cada fila crea /ig/<slug> y /tt/<slug>: redirigen a la página de destino
con UTM (utm_source=instagram|tiktok, utm_medium=social,
utm_campaign=bio|post, utm_content=<slug>), así GA4 dice qué post trae cada visita.

Para un post nuevo: añade una fila y ejecuta `python3 _herramientas/enlaces_redes.py`
desde la raíz del repo. Las páginas llevan noindex y no van en el sitemap.
"""
import os

# slug, destino, campaña, nota (fecha y post)
ENLACES = [
    ("bio", "/", "bio", "Enlace de la bio"),
    ("comida", "/aplicaciones-a-medida", "post", "11/12/2026 · ¿Por qué la comida a domicilio tarda menos si ves el mapa?"),
    ("spotify", "/aplicaciones-a-medida", "post", "13/12/2026 · Ocultar a un artista en Spotify"),
    ("toalla", "/diseno-web", "post", "14/12/2026 · ¿Por qué hacemos lo que hace la mayoría?"),
]

FUENTES = {"ig": "instagram", "tt": "tiktok"}

PLANTILLA = """<!doctype html><html lang="es"><head><meta charset="utf-8"><title>amable</title><meta name="robots" content="noindex,follow"><link rel="canonical" href="https://amableagencia.com{destino}"><meta http-equiv="refresh" content="0; url={url}"><script>location.replace("{js}")</script></head><body><a href="{url}">amable</a></body></html>
"""

raiz = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
for carpeta, fuente in FUENTES.items():
    os.makedirs(os.path.join(raiz, carpeta), exist_ok=True)
    for slug, destino, campana, _ in ENLACES:
        url = f"{destino}?utm_source={fuente}&amp;utm_medium=social&amp;utm_campaign={campana}&amp;utm_content={slug}"
        with open(os.path.join(raiz, carpeta, f"{slug}.html"), "w") as f:
            f.write(PLANTILLA.format(destino=destino, url=url, js=url.replace("&amp;", "&")))
print("Hecho:", len(ENLACES) * len(FUENTES), "páginas")
