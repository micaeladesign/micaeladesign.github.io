#!/usr/bin/env python3
"""
Genera una carpeta por universidad (palermo/, austral/, barcelo/, usal/) a partir de index.html.

Por qué: un link limpio como /universidades/palermo/ no depende de que la app donde se abre
conserve el ?u= de la URL, y la tarjeta que se ve al compartirlo ya sale con el nombre de la universidad.

Uso (desde la raíz del repo):  python3 universidades/generar.py
Hay que correrlo cada vez que se edite index.html. Los nombres salen de propuesta.js.
"""

import html
import pathlib
import re

base = pathlib.Path(__file__).parent
plantilla = (base / "index.html").read_text(encoding="utf-8")
js = (base / "propuesta.js").read_text(encoding="utf-8")

# Claves y nombres desde propuesta.js: "  palermo: {\n    nombre: \"Universidad de Palermo\","
universidades = re.findall(r'^  (\w+): \{\n    nombre: "([^"]+)"', js, re.M)


def reemplazar(texto, viejo, nuevo):
    assert texto.count(viejo) == 1, f"No encontré (o está repetido): {viejo}"
    return texto.replace(viejo, nuevo)


for clave, nombre in universidades:
    pagina = plantilla
    n = html.escape(nombre)

    # Las páginas viven una carpeta más abajo: ajustar rutas relativas
    pagina = reemplazar(pagina, 'href="propuesta.css?', 'href="../propuesta.css?')
    pagina = reemplazar(pagina, 'src="propuesta.js?', 'src="../propuesta.js?')
    pagina = reemplazar(pagina, 'class="brand" href="../"', 'class="brand" href="../../"')
    pagina = reemplazar(pagina, 'href="../#work"', 'href="../../#work"')

    # Título y tarjeta al compartir con el nombre de la universidad
    pagina = reemplazar(
        pagina,
        "<title>Asistente para alumnos — Propuesta de Micaela Cañal</title>",
        f"<title>Asistente para alumnos de {n} — Propuesta de Micaela Cañal</title>",
    )
    pagina = reemplazar(
        pagina,
        'content="Un asistente virtual que acompaña a los alumnos de tu universidad, por Micaela Cañal."',
        f'content="Un asistente virtual que acompaña a los alumnos de {n}, por Micaela Cañal."',
    )

    # Le dice a propuesta.js qué universidad es
    pagina = reemplazar(
        pagina,
        '<script src="../propuesta.js?',
        f'<script>window.UNIVERSIDAD = "{clave}";</script>\n  <script src="../propuesta.js?',
    )

    carpeta = base / clave
    carpeta.mkdir(exist_ok=True)
    (carpeta / "index.html").write_text(pagina, encoding="utf-8")
    print(f"universidades/{clave}/index.html")
