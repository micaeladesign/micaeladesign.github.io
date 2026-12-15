# Apple Human Interface Guidelines (layout, tipografía y color): resumen

Fuente: [developer.apple.com/design/human-interface-guidelines](https://developer.apple.com/design/human-interface-guidelines/), secciones [Layout](https://developer.apple.com/design/human-interface-guidelines/layout), [Typography](https://developer.apple.com/design/human-interface-guidelines/typography) y [Color](https://developer.apple.com/design/human-interface-guidelines/color). Las HIG son las pautas de Apple para iOS, iPadOS, macOS, watchOS, tvOS y visionOS. Desde 2025 el lenguaje visual incorpora **Liquid Glass**, un material translúcido para controles y navegación.

La filosofía de fondo: la interfaz tiene que dejar protagonismo al contenido, ser clara y sentirse coherente con el resto del sistema.

---

## 1. Layout

- **Safe areas:** zonas donde el contenido no queda tapado por la isla dinámica, el notch, el indicador de inicio o las barras. Los controles van siempre dentro de la safe area; los fondos pueden extenderse hasta el borde.
- **Layout margins:** márgenes estándar del sistema para que el contenido respire y quede alineado con otras apps.
- **Jerarquía:** lo más importante arriba y al principio; agrupar elementos relacionados; usar alineación y espacio en blanco antes que divisores.
- **Adaptabilidad:** el mismo diseño tiene que funcionar en distintos tamaños, orientaciones, modo multitarea en iPad y con textos agrandados (Dynamic Type). Apple usa **size classes** (*compact* y *regular*) para describir el espacio disponible.
- **Áreas táctiles:** mínimo **44 × 44 pt** para cualquier control tocable.
- **Unidad:** puntos (pt), que se traducen a píxeles según la densidad de la pantalla (@2x, @3x).
- **Consistencia con el sistema:** usar las barras de navegación, tab bars y hojas (*sheets*) estándar ayuda a que la app se sienta familiar.

## 2. Tipografía

- **Fuentes del sistema:** San Francisco (SF Pro en iPhone, iPad y Mac; SF Compact en Apple Watch) y New York como serif. Están optimizadas para leerse bien a cualquier tamaño.
- **Text styles:** estilos con nombre según su función, que se adaptan solos con Dynamic Type. En iOS, en tamaño por defecto:

  | Estilo | Tamaño aprox. |
  |---|---|
  | Large Title | 34 pt |
  | Title 1 | 28 pt |
  | Title 2 | 22 pt |
  | Title 3 | 20 pt |
  | Headline | 17 pt semibold |
  | Body | 17 pt |
  | Callout | 16 pt |
  | Subheadline | 15 pt |
  | Footnote | 13 pt |
  | Caption 1 | 12 pt |
  | Caption 2 | 11 pt |

- **Dynamic Type:** la persona elige el tamaño de texto en Ajustes y la app tiene que respetarlo; el layout debe acomodarse (por ejemplo, pasar de horizontal a vertical cuando el texto crece).
- **Buenas prácticas:** pocos pesos y tamaños por pantalla, jerarquía con peso y color además de tamaño, nunca texto menor a 11 pt en iOS, y evitar pesos muy finos en tamaños chicos.
- **Fuentes propias:** se pueden usar, pero tienen que ser legibles y soportar Dynamic Type y accesibilidad.

## 3. Color

- **Colores del sistema:** paleta de colores (azul, verde, rojo, etc.) que Apple ajusta automáticamente para modo claro, oscuro y alto contraste.
- **Colores semánticos:** se nombran por función, no por tono: *label*, *secondaryLabel*, *systemBackground*, *secondarySystemBackground*, *separator*. Usarlos hace que la interfaz se adapte sola al modo oscuro.
- **Color de acento (tint):** un color de marca para los elementos interactivos. Mejor usarlo con moderación y de forma consistente, así la gente aprende que "ese color se toca".
- **Accesibilidad:** contraste suficiente (Apple recomienda como mínimo 4.5:1 para texto chico) y nunca depender solo del color para transmitir estado; sumar íconos, texto o forma.
- **Modo oscuro:** no es invertir colores. Los fondos usan grises oscuros con niveles de elevación y los colores se vuelven un poco más brillantes para mantener el contraste.
- **Significados culturales y del sistema:** el rojo suele asociarse a acciones destructivas; no conviene usarlo para otra cosa.
- **Materiales:** fondos translúcidos (y Liquid Glass en las versiones recientes) dan profundidad; el texto encima tiene que usar los colores de *vibrancy* para seguir siendo legible.

---

## Aplicado a interfaces conversacionales

- El campo de texto y los botones de envío dentro de la **safe area**, por encima del teclado y del indicador de inicio.
- Mensajes en **Body** para que escalen con Dynamic Type; probar el chat con el tamaño de texto más grande de accesibilidad.
- Colores **semánticos** para las burbujas, así el modo oscuro funciona sin rediseñar.
- Un solo **color de acento** para lo accionable (enviar, respuestas sugeridas, links).

## Para practicar

1. Descargar el kit oficial de iOS para Figma (Apple Design Resources) y armar una pantalla de chat con componentes nativos.
2. Hacer la misma pantalla en modo claro, oscuro y con Dynamic Type en tamaño grande.
3. Comparar esa pantalla con la versión en Material 3 y escribir qué cambia y por qué.
