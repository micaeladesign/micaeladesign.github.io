# Laws of UX: resumen

Fuente: [lawsofux.com](https://lawsofux.com/) (Jon Yablonski). El sitio reúne unas 30 "leyes": principios de psicología cognitiva y de la Gestalt que explican cómo percibimos, decidimos y recordamos. Las agrupo por tema y agrego cómo aplican a chatbots y agentes de IA.

---

## 1. Percepción y agrupamiento (Gestalt)

| Ley | Idea en una línea | En una interfaz conversacional |
|---|---|---|
| **Proximidad** | Lo que está cerca se percibe como relacionado. | Separar visualmente cada turno del diálogo; agrupar los botones de respuesta rápida pegados al mensaje que los origina. |
| **Similitud** | Elementos que se parecen se leen como del mismo tipo. | Mensajes del usuario y del bot con estilos claramente distintos y consistentes. |
| **Región común** | Un borde o fondo compartido agrupa. | Usar una tarjeta para encerrar el resultado de una acción del agente (por ejemplo, una reserva confirmada). |
| **Conexión uniforme** | Lo que está unido por líneas o conectores se percibe como relacionado. | Pasos de un flujo del agente conectados por una línea de progreso. |
| **Prägnanz** | Interpretamos las formas complejas de la manera más simple posible. | Íconos y estados simples; evitar indicadores ambiguos de "pensando". |

## 2. Decisión y carga cognitiva

| Ley | Idea en una línea | En una interfaz conversacional |
|---|---|---|
| **Hick** | Más opciones, más tiempo para decidir. | Ofrecer 2 a 4 respuestas sugeridas, no 10. |
| **Sobrecarga de opciones** | Demasiadas alternativas paralizan. | Si el agente encuentra muchos resultados, mostrar los mejores y ofrecer "ver más". |
| **Carga cognitiva** | La capacidad mental disponible es limitada. | Respuestas cortas, una idea por mensaje, datos clave resaltados. |
| **Miller** | La memoria de trabajo retiene pocos elementos a la vez (el famoso 7 ± 2, hoy se habla de menos). | No pedir que el usuario recuerde datos de mensajes anteriores: repetirlos cuando hacen falta. |
| **Chunking** | Agrupar información en bloques la hace más fácil de procesar. | Separar un código de reserva o un teléfono en grupos; listas en vez de párrafos largos. |
| **Memoria de trabajo** | Guardamos información temporal para completar una tarea. | Mostrar un resumen antes de confirmar ("Vas a reservar X para el día Y"). |
| **Navaja de Occam** | Entre soluciones equivalentes, la más simple. | Eliminar pasos del flujo que el bot puede inferir. |
| **Tesler (conservación de la complejidad)** | Toda tarea tiene una complejidad que no desaparece: alguien tiene que absorberla. | Que la absorba el agente (inferir fecha, completar datos conocidos), no el usuario. |
| **Pareto** | El 80 % de los efectos sale del 20 % de las causas. | Diseñar primero y mejor los intents más frecuentes. |

## 3. Interacción y tiempo

| Ley | Idea en una línea | En una interfaz conversacional |
|---|---|---|
| **Fitts** | Cuanto más grande y cerca está un objetivo, más fácil es alcanzarlo. | Botones de respuesta rápida grandes y cerca del campo de texto, sobre todo en mobile. |
| **Umbral de Doherty** | La productividad sube cuando el sistema responde en menos de ~400 ms. | Si el modelo tarda, mostrar feedback inmediato (streaming, indicador de escritura, pasos del agente). |
| **Flow** | Estado de concentración total cuando el desafío y la habilidad están balanceados. | Evitar interrupciones innecesarias (confirmaciones de más, pop-ups). |
| **Postel** | Ser liberal con lo que se acepta y conservador con lo que se envía. | Aceptar fechas, montos y nombres escritos de muchas formas; responder siempre con un formato claro y consistente. |
| **Parkinson** | Una tarea se expande hasta ocupar el tiempo disponible. | Autocompletar y sugerir para acortar el tiempo de la tarea. |
| **Paradoja del usuario activo** | La gente no lee instrucciones: empieza a usar directamente. | Enseñar en contexto con ejemplos de prompts, no con un tutorial al inicio. |

## 4. Memoria, atención y emoción

| Ley | Idea en una línea | En una interfaz conversacional |
|---|---|---|
| **Jakob** | Los usuarios pasan la mayor parte del tiempo en otros productos y esperan que el tuyo funcione igual. | Respetar patrones conocidos de chat: input abajo, mensajes recientes abajo, burbujas. |
| **Modelo mental** | Las personas actúan según lo que creen que es el sistema. | Dejar claro qué puede y qué no puede hacer el agente desde el primer mensaje. |
| **Efecto estético-usabilidad** | Lo lindo se percibe como más usable. | Un buen craft visual aumenta la confianza en un bot, pero no tapa errores de flujo. |
| **Von Restorff (aislamiento)** | Lo que se diferencia se recuerda. | Destacar solo la acción principal o la advertencia importante, no todo. |
| **Posición serial** | Recordamos mejor el primer y el último ítem de una lista. | Poner lo más importante al principio o al final de la respuesta. |
| **Peak-end** | Juzgamos una experiencia por su pico y su final. | Cuidar el cierre de la conversación y los momentos de error (los "picos" negativos). |
| **Gradiente de meta** | La motivación aumenta al acercarse a la meta. | Mostrar progreso: "Paso 2 de 3". |
| **Zeigarnik** | Recordamos mejor las tareas incompletas. | Retomar conversaciones a medio terminar ("¿Seguimos con tu reserva?"). |
| **Atención selectiva** | Filtramos lo que no parece relevante (incluso la "ceguera de banners"). | Que la información crítica no se vea como un anuncio o un bloque decorativo. |
| **Sesgo cognitivo** | Errores sistemáticos de razonamiento que influyen en las decisiones. | Cuidado con el sesgo de automatización: la gente tiende a confiar de más en lo que dice la IA. Mostrar fuentes y nivel de certeza. |

---

## Para practicar

- Tomar una pantalla del chatbot de Ele y anotar en Figma qué leyes cumple y cuáles rompe.
- Rediseñar un flujo aplicando Hick, Fitts y Doherty, y documentar el antes/después como mini caso de estudio.
