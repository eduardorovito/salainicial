# Manual de marca de salainicial

Reglas para que todo el sitio se vea como una sola cosa. Los valores viven en `src/styles/global.css` (bloque `:root`): si algo cambia, se cambia ahí y no en cada página.

## 1. Tipografía

| Uso | Fuente | Peso | Tamaño |
|---|---|---|---|
| Títulos, logotipo, botones | Fredoka | 600 | `--step-1` a `--step-4` |
| Texto corrido | Nunito Sans | 400 / 700 | `--step-0` (17 px) |
| Fichas imprimibles (SVG) | Andika y Atkinson | – | según la hoja |

- Interlineado: títulos 1,2 (h1 1,15); texto 1,6; textos cortos de tarjeta 1,45.
- Los títulos usan `text-wrap: balance`. Ancho de lectura máximo: `--measure` (68 caracteres).
- Escala: `--step--1` 14 px · `--step-0` 17 px · `--step-1` 21 px · `--step-2` 27 px · `--step-3` 30–42 px · `--step-35` 35–53 px · `--step-4` 42–70 px.

## 2. Color

| Token | Valor | Uso |
|---|---|---|
| Papel `--paper` | `#fff8ec` | Fondo general |
| Tinta `--ink` | `#1d2433` | Texto |
| Pizarra `--pizarra-500` / `-700` | `#1e6b5c` | Color principal, botones, enlaces |
| Mandarina `--mandarina-500` / `-700` | `#f0643a` / `#b93a0e` | Círculo (3 años), Actividades |
| Sol `--sol-500` / `-700` | `#f6be3b` / `#946200` | Cuadrado (4 años), fichas |
| Cielo `--cielo-500` / `-700` | `#4fa3d9` / `#216ea0` | Triángulo (5 años), cuentos y blog |
| Lila `--lila-500` / `-700` | `#9b7bd4` / `#6f4bb3` | Juegos, Comunidad, Proyectos |

Reglas de contraste:
- Texto claro sobre color de sección: usar siempre el tono **700** (`--cat-deep` con `--on-cat-deep`). Cumple 4,5:1 contra Papel.
- Los tonos **500** son para formas decorativas y fondos teñidos (`color-mix(in srgb, var(--cat) 24%, var(--paper))`), nunca para texto.
- Texto sobre fotos: título blanco sobre degradado oscuro.

## 3. Espacios

Escala (`--space-*`): 1 = 4 px · 2 = 8 · 3 = 12 · 4 = 16 · 5 = 24 · 6 = 32 · 7 = 48 · 8 = 72 · 9 = 96.

Ritmo vertical (de menor a mayor jerarquía):
- Entre título y texto que le sigue: `--space-4` (`:where(h1..h4) + :where(p, ul, ol)` ya lo aplica).
- Etiqueta de sección → título: `--space-3`. Título → descripción: `--space-3`. Descripción → datos (edades, duración): `--space-4`.
- Cabecera de bloque (`.section-head`) → contenido: `--space-7`.
- Entre tarjetas: `--space-5` (listas de recursos `--space-4`).
- Entre bloques de la portada: `--space-9`.
- Prosa: párrafos `--space-5`; antes de h2 `--space-8`; antes de h3 `--space-7`; después de h2 / h3 `--space-4`; ítems de lista `--space-3`.
- Relleno interno de tarjeta: `--space-5` en celular, `--space-6` en pantallas grandes.
- Gutter lateral: `--gutter`. Contenedor: `--container` (74 rem).

## 4. Formas

- Tarjetas: radio 20 px (`--radius`). Paneles grandes y portadas: 28 px (`--radius-lg`). Fotos dentro de tarjetas: 14 px. Botones y etiquetas: píldora (999 px).
- Bordes: 1 px `--line`. Sombras: `--shadow-sm` en reposo, `--shadow` al pasar el cursor.
- Movimiento: 160–220 ms con `--ease-out`; elevar 2–4 px al pasar. Respetar `prefers-reduced-motion`.

## 5. Componentes

- **Etiqueta de sección** (`.section-label`): píldora con `--cat-deep`, texto claro, 12 px, negrita.
- **Edades:** círculo Mandarina = 3, cuadrado Sol = 4, triángulo Cielo = 5. Aparecen como marcador en los selectores y etiquetas.
- **Tarjeta con foto:** foto a sangre, degradado oscuro, título blanco, barra pequeña con el color de la sección. Contador y flecha como píldoras blancas arriba.
- **Fila de recurso:** foto a la izquierda (arriba en celular). Si no hay foto, panel teñido con el ícono de la sección (`CatIcon`); nunca queda un hueco.
- **Tarjeta de ficha:** hoja real sobre panel teñido rotativo (Mandarina, Sol, Cielo, Lila) con leve inclinación que se endereza al pasar el cursor.
- **Tarjeta de idea:** ícono de la sección en un cuadrado teñido de 3,75 rem, etiqueta, título y detalle.
- **Banda de comunidad:** panel Lila 700 con texto blanco, botón Papel y tres figuras (círculo, cuadrado, triángulo).
- **Buscador:** página `/buscar/` (sin indexar y sin anuncios) que filtra en el navegador el índice `/buscar.json`, generado al compilar con todos los recursos y secciones. Ícono en el menú y campo en la portada. Si se suma una sección o campo nuevo, el índice lo toma solo desde `src/pages/buscar.json.ts`.
- **Anuncios** (`AdSlot`): siempre con espacio propio y rótulo; nunca pegados a un título.

## 6. Imágenes

- Solo Unsplash, registradas en `src/data/fotos.ts` con autor y texto alternativo.
- Sin personas reconocibles cuando se pueda (manos, materiales, objetos, paisajes): evita elegir por origen de las personas y respeta la privacidad.
- Las fichas no llevan foto: su imagen es la hoja.

## 7. Voz

- Público: docentes (adultos). Siempre «para docentes con niños de X años», nunca «para niños».
- Español neutro con «tú» en todas las páginas. Sin voseo ni regionalismos.
