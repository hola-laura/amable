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
    ("diseno-politica", "/auditoria-ux", "post", "30/12/2026 · El diseño también vota (DhlT3DSpCrp)"),
    ("tienda-navidad", "/auditoria-ux", "post", "24/12/2026 · Por qué sales de la tienda con cinco cosas (DhV1LLoBQwI)"),
    ("alerta-hawai", "/auditoria-ux", "post", "23/12/2026 · La falsa alerta de misil de Hawái (DhSXhbayrvA)"),
    ("chupa-chups", "/diseno-logos", "post", "22/12/2026 · El logo de Chupa Chups lo diseñó Salvador Dalí (DhPmXOQiV2C)"),
    ("mitos-ux", "/auditoria-ux", "post", "15/12/2026 · La gente no es como te la imaginas (Dg-PfJMN3C1)"),
    ("comida", "/aplicaciones-a-medida", "post", "11/12/2026 · ¿Por qué la comida a domicilio tarda menos si ves el mapa?"),
    ("spotify", "/aplicaciones-a-medida", "post", "13/12/2026 · Ocultar a un artista en Spotify"),
    ("toalla", "/diseno-web", "post", "14/12/2026 · ¿Por qué hacemos lo que hace la mayoría?"),
    ("lento", "/caso-app-pilates-lento", "post", "10/12/2026 · Lento: pilates sin prisa (Dgw-vC9okuL)"),
    ("marca-coherente", "/diseno-logos", "post", "8/12/2026 · ¿Por qué tu marca parece hecha por tres personas? (DgsJf6Di4eW)"),
    ("puerta", "/auditoria-ux", "post", "5/12/2026 · ¿Empujas o tiras? (Dgk6tO3gpdT)"),
    ("estrategia", "/diseno-logos", "post", "4/12/2026 · Estrategia de marca (DgipSJFgQ6D)"),
    ("curso-ia", "/guia/", "post", "3/12/2026 · El nuevo curso inservible de moda (DgfCpXRg-Jy)"),
    ("revision-web", "/auditoria-ux", "post", "2/12/2026 · Reviso muchas webs y apps (Dgc8EeijaIB)"),
    ("flujos", "/aplicaciones-a-medida", "post", "1/12/2026 · Antes de diseñar un flujo nuevo (DgaZRjhjqXv)"),
    ("blanding", "/diseno-logos", "post", "30/11/2026 · Tapa el nombre de tu marca (DgYSWcKCHYD)"),
    ("claro", "/diseno-logos", "post", "29/11/2026 · Lo claro es el nuevo bonito (DgWDZbdgl4p)"),
    ("cafe", "/diseno-web", "post", "29/11/2026 · ¿Por qué siempre pides el café mediano? (DgU6RgVggMi)"),
    ("crap", "/diseno-web", "post", "28/11/2026 · Tu web es crap o CRAP? (DgR3Un5gkHg)"),
    ("estilos", "/diseno-logos", "post", "27/11/2026 · Clase de estilos gráficos (DgPd5uVgm6v)"),
    ("aurea", "/gestion-redes-sociales", "post", "26/11/2026 · Proporción áurea (DgN4DiQFnNa)"),
    ("infografia", "/infografias-interactivas", "post", "25/11/2026 · Infografía interactiva (DgK2T96TfMU)"),
    ("citas", "/como-reducir-citas-perdidas", "post", "23/11/2026 · Citas que se caen (DgGFUs8lpEt)"),
    ("barro", "/diseno-web", "post", "22/11/2026 · Web de barro (DgCgv6bCjKV)"),
    ("sorbete", "/diseno-logos", "post", "20/11/2026 · Marca sorbete (Df9iG5vAltJ)"),
    ("ia-contexto", "/guia/", "post", "19/11/2026 · Le pedí a la IA el mismo post dos veces (Df76FMcAl5E)"),
    ("guia-ia", "/guia/", "post", "18/11/2026 · La IA también puede ser para ti (Df5MUT7CnSU)"),
    ("kit", "/kit/", "post", "16/11/2026 · Tu marca y tu web en un día (DfzzDWfC2rI)"),
    ("color", "/diseno-logos", "post", "15/11/2026 · Psicología del color (Dfw6aCegjaT)"),
    ("servicios", "/servicios", "post", "14/11/2026 · Web, reservas, IA y software (DfvExE9CAcM)"),
    ("montana", "/caso-web-guia-montana", "post", "13/11/2026 · Web de un guía de montaña (Dfr2LQQCiha)"),
    ("vereda", "/caso-marca-aceite-vereda", "post", "12/11/2026 · Vereda (DfpifaoChmK)"),
    ("ia-clientes", "/automatizacion-negocios", "post", "11/11/2026 · La IA no te quita clientes (DfmUn7yCipB)"),
    ("movil", "/diseno-web", "post", "10/11/2026 · El móvil en el bolsillo de tus clientes (Dfj2zMTCOLW)"),
    ("presupuesto", "/caso-presupuestos-construccion", "post", "10/11/2026 · ¿Me pasas hoy el presupuesto? (DfjbhyNggVv)"),
    ("facturas", "/automatizacion-negocios", "post", "9/11/2026 · 552 horas copiando facturas (Dfh9N7SiDND)"),
    ("llamadas", "/automatizacion-negocios", "post", "8/11/2026 · Llamadas perdidas (DfemmhFAu3-)"),
    ("web-o-ninguna", "/diseno-web", "post", "7/11/2026 · ¿Tu negocio tiene una web así? (Dfb1sESiYZR)"),
    ("nace-amable", "/", "post", "6/11/2026 · Así nace amable (DfaKwkKCJBv)"),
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
