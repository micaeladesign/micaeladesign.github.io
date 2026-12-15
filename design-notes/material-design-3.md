# Material Design 3 (Foundations y Styles): resumen

Fuente: [m3.material.io/foundations](https://m3.material.io/foundations) y [m3.material.io/styles](https://m3.material.io/styles). Material 3 es el sistema de diseño open source de Google. Desde 2025 incluye la variante **M3 Expressive**, con más énfasis en formas, movimiento y jerarquía visual. Acá resumo las bases que sirven para cualquier producto, no solo Android.

---

## 1. Design tokens

- Un **token** es una decisión de diseño con nombre: un color, un tamaño de tipografía, un radio de esquina. En vez de escribir `#6750A4`, se usa `md.sys.color.primary`.
- Hay tres niveles: **reference** (los valores crudos de la paleta), **system** (roles con significado, como *primary* o *surface*) y **component** (cómo usa cada componente esos roles).
- Ventaja: cambiar un token cambia todo el producto de forma coherente (modo oscuro, marca nueva, accesibilidad).
- **En Figma:** equivale a usar *variables* con colecciones y modos. Es la mejor forma de mostrar en el portfolio que entendés design systems.

## 2. Layout

- **Window size classes:** el layout se decide según el ancho disponible, no según el dispositivo.
  - Compact: menos de 600 dp (celular vertical)
  - Medium: 600 a 839 dp (tablet vertical, plegables)
  - Expanded: 840 a 1199 dp
  - Large: 1200 a 1599 dp
  - Extra-large: 1600 dp o más
- **Paneles:** en pantallas anchas la interfaz se divide en uno, dos o tres paneles (por ejemplo, lista + detalle).
- **Espaciado:** grilla de 4 dp; la mayoría de márgenes y paddings son múltiplos de 8.
- **Partes de un layout:** navegación (barra, riel o drawer según el tamaño), barras de app, cuerpo y márgenes.

## 3. Color

- **Dynamic color:** a partir de un color semilla (o del fondo de pantalla del usuario) se generan paletas tonales completas.
- **Roles de color:** en vez de "violeta" o "gris" se habla de *primary*, *secondary*, *tertiary*, *error*, *surface*, *outline*. Cada rol tiene su par **on-** (por ejemplo, *on-primary*) para el texto o ícono que va encima, lo que garantiza contraste.
- **Containers:** versiones más suaves (*primary-container*) para elementos con menos énfasis.
- **Surfaces:** varios niveles de superficie (*surface-container-lowest* a *highest*) reemplazan a la sombra para indicar jerarquía.
- **Modo claro y oscuro** salen del mismo esquema, cambiando qué tono de la paleta ocupa cada rol.
- **Herramienta útil:** Material Theme Builder (plugin de Figma) genera el esquema completo como variables.

## 4. Tipografía

- **Type scale** de 15 estilos: cinco roles (**display, headline, title, body, label**) en tres tamaños (large, medium, small).
  - *Display:* números o textos muy cortos y grandes.
  - *Headline:* títulos de pantalla o sección.
  - *Title:* títulos de componentes (tarjetas, diálogos).
  - *Body:* texto largo.
  - *Label:* botones, chips, textos chicos de UI.
- Fuente por defecto: Roboto (y Roboto Flex como fuente variable), pero el sistema funciona con cualquier familia.
- Cada estilo es un token con tamaño, interlineado, peso y tracking.

## 5. Forma, elevación y movimiento

- **Forma:** escala de radios de esquina (de *none* a *full*). Las formas comunican estado y jerarquía; en M3 Expressive se usan formas más variadas.
- **Elevación:** se comunica sobre todo con el color de la superficie (tonal), y la sombra se usa con moderación.
- **Movimiento:** curvas de easing y duraciones estándar; en Expressive se suma un sistema de *springs* (física de resortes) para que las transiciones se sientan naturales.

## 6. Interacción

- **Estados:** hover, focus, pressed, dragged, disabled, seleccionado. Se muestran con una capa (*state layer*) de opacidad sobre el componente, no cambiando el color base.
- **Área táctil mínima:** 48 × 48 dp aunque el ícono sea más chico.
- **Gestos e inputs:** contemplar touch, mouse, teclado y lectores de pantalla.

## 7. Accesibilidad y contenido

- Contraste mínimo de 4.5:1 para texto normal y 3:1 para texto grande y elementos gráficos (WCAG).
- No transmitir información solo con color.
- Orden de foco lógico, etiquetas para lectores de pantalla, textos que se adaptan al tamaño de fuente del sistema.
- **Content design:** textos claros, concisos, con voz activa y orientados a la acción en botones.

---

## Aplicado a interfaces conversacionales

- Usar **roles de color** para diferenciar burbujas: usuario en *primary-container*, bot en *surface-container*.
- Usar la **type scale**: *body large* para mensajes, *label* para chips de respuesta rápida, *title* para tarjetas de resultado.
- Chips de sugerencia (los *suggestion chips* de Material) para respuestas rápidas, con área táctil de 48 dp.
- En pantallas anchas (expanded), mostrar el chat en un panel y el contexto del agente (fuentes, pasos, documentos) en otro.

## Para practicar

1. Generar un tema con Material Theme Builder a partir del color de marca del portfolio.
2. Armar en Figma una colección de variables (color con modos claro/oscuro, tipografía, espaciado).
3. Diseñar una pantalla de chat usando solo esos tokens, en compact y en expanded.
