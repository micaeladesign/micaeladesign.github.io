# Notas de estudio: UI visual y principios de UX

Resúmenes propios, en español, de tres guías gratuitas que uso como base para el craft visual. Son apuntes de estudio: escritos con mis palabras, con ejemplos pensados para interfaces conversacionales y agentes de IA. Para el detalle completo, siempre conviene ir a la fuente.

| Recurso | Qué cubre | Nota |
|---|---|---|
| [Laws of UX](https://lawsofux.com/) | Principios de psicología aplicados al diseño | [laws-of-ux.md](laws-of-ux.md) |
| [Material Design 3 · Foundations y Styles](https://m3.material.io/foundations) | Sistema de diseño de Google: tokens, layout, color, tipografía, interacción | [material-design-3.md](material-design-3.md) |
| [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) | Layout, tipografía y color en plataformas de Apple | [apple-hig.md](apple-hig.md) |

## Cómo usar estas notas

1. Leer la nota y después la fuente original de cada sección.
2. Hacer el ejercicio de práctica que aparece al final de cada nota, en Figma.
3. Sumar al portfolio lo que salga de esos ejercicios (capturas, componentes, decisiones explicadas).

## Comparación rápida entre Material y Apple

| Tema | Material Design 3 | Apple HIG |
|---|---|---|
| Unidad | dp (density-independent pixels) | pt (puntos) |
| Grilla base | Múltiplos de 4 dp (8 dp para la mayoría de espaciados) | Márgenes y safe areas del sistema; espaciado en múltiplos de 4/8 pt por convención |
| Área táctil mínima | 48 × 48 dp | 44 × 44 pt |
| Tipografía | Escala de 15 estilos (display, headline, title, body, label) | Text styles con Dynamic Type (Large Title a Caption 2) |
| Color | Roles de color generados desde un color semilla (dynamic color) | Colores de sistema y semánticos que se adaptan a modo claro/oscuro |
| Adaptación | Window size classes (compact, medium, expanded, large, extra-large) | Size classes (compact / regular) y safe areas |

> Estas notas están en el repo del portfolio pero no están enlazadas desde el sitio.
