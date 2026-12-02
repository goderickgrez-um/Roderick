# DESIGN.md · Portafolio Roderick Grez (v2 · borrador para aprobar)

> Ficha de diseño del portafolio. Se escribe antes del código y se mantiene en el repo: cualquier cambio futuro debe respetarla.
> Método: xiaopu `web-design` (ficha primero) + garden `web-design-engineer` (lectura de diseño, protocolo de rediseño) + `emil-design-eng` (interacción y movimiento).

## 0. Lectura de diseño

```yaml
artefacto: portafolio profesional de una página (GitHub Pages, sin servidor)
público: 1) empleadores de part time y práctica, 2) clientes que encarguen una web o app
mensaje en 10 s: "capaz, con criterio y con potencial de crecer; se adapta a lo que venga"
lenguaje visual: "editorial de luz" × "plano técnico". Fotografía cálida de atardecer y fuego
                 sobre noche, con trazos de ingeniería (cotas, retículas, líneas finas, rojo señal)
referencias: Linear (rigor y sobriedad), Ryzen (negro + brasa), Tron: Legacy (líneas de luz sobre negro),
             Ready Player One (energía), ilustración vectorial técnica (tus afiches)
modo: rediseño · conservar (estructura, contenido, rutas, accesibilidad y bilingüe se mantienen)
variación visual: 7/10      # bento no uniforme, franjas fotográficas a sangre
intensidad de movimiento: 5/10   # nivel L2
densidad de información: 4/10    # aire; lo importante, grande
dependencia de imágenes: 8/10    # tus fotos son la identidad
fidelidad a lo existente: 6/10   # se conservan los datos y las funciones, cambia el lenguaje visual
```

Personalidad (tus palabras): **observador, técnico, variado**; atención al detalle, paciencia, enseñar y aprender
enseñando, explicar simple lo complejo, curiosidad por las personas, ganas de mejorar lo que toca.

## 1. Color (modo oscuro como principal)

| Token | Valor | Uso | Contraste sobre fondo |
|---|---|---|---|
| `--bg` | `#0B0D11` | Fondo noche | |
| `--surface` | `#13161C` | Tarjetas y paneles | |
| `--line` | `rgba(243,238,230,.10)` | Retícula, bordes, cotas | |
| `--text` | `#F3EEE6` | Texto principal (blanco cálido, no puro) | 16,8:1 |
| `--muted` | `#A3ABB5` | Texto secundario | 8,4:1 |
| `--amber` | `#F2A33A` | **Acento principal**: luz de atardecer; botones, cifras, foco | 9,3:1 |
| `--ember` | `#E8692E` | Brasa del aro de fuego; degradados y estados activos | 6,0:1 |
| `--signal` | `#E2363F` | Rojo de los afiches; **solo** marcas pequeñas: cotas, puntos, insignias | 4,5:1 (solo texto grande) |
| `--scan` | `#5CC8D6` | Línea técnica estilo Tron; detalles mínimos de "plano", nunca relleno | 9,9:1 |

Reglas: ámbar ≤ 10 % de la superficie; rojo ≤ 2 %; cian solo en trazos de 1 px. El texto sobre ámbar va en `--bg` (9,3:1).
Modo claro (opcional en el panel): papel cálido `#F4EFE7`, tinta `#14171C`, mismo ámbar oscurecido `#B86E0F`.
Alto contraste: blanco y negro puros, acento `#FFC24D`.

## 2. Tipografía (alojada en el repo, sin pedir nada a Google)

| Rol | Fuente | Uso |
|---|---|---|
| Titulares | **Space Grotesk** 500–700 | Nombre, títulos de sección, nombres de proyecto. Técnica con carácter |
| Acento editorial | **Instrument Serif** itálica | La frase del Salmo, citas, una palabra destacada por título. Aporta calidez |
| Datos y etiquetas | **JetBrains Mono** 400 | Cifras, fechas, etiquetas tipo plano ("FIG. 01", "N.º 02"), tecnologías |
| Cuerpo | Space Grotesk 400 | Texto corrido, 17–18 px, interlineado 1,6, máximo 68 caracteres |

Escala (fluida): 14 · 16 · 18 · 22 · 28 · 40 · 64 · clamp(56px, 11vw, 136px) para el nombre.
Títulos con `letter-spacing: -0.03em`; etiquetas mono en mayúsculas con `+0.08em`.

## 3. Componentes

- **Portada**: nombre enorme; frase del Salmo en serif itálica; retrato *luz dinámica* recortado con marcas de corte y
  cotas finas; leyenda mono "FIG. 01 · LUZ DINÁMICA"; 3 cifras en mono; botones "Ver proyectos" (ámbar) y "Descargar CV".
- **Franja de firma**: *aro de fuego* a sangre, con un degradado nocturno y una línea: "Construyo con luz: observar,
  entender, construir, enseñar".
- **Proyectos (bento no uniforme)**: tarjeta con captura real de la app (no ilustración), número de catálogo mono,
  nombre, una frase y botones. Los tamaños siguen la jerarquía (ver §5).
- **Cómo trabajo**: 4 pasos numerados (Observar → Entender → Construir → Enseñar) con una línea que los une, como un plano.
- **Lo que me mueve**: 3 afiches en cuadrícula desfasada + la frase del Salmo + "Diseño visual asistido por IA".
- **Mirar el mundo**: tira horizontal de fotos (atardecer, olas, macro, Puerto Varas, Gundam, silueta familiar) con
  pies de foto mono y enlace a la galería 3D.
- **Sobre mí**: texto + foto con el pato (el toque humano) + datos (estudios, idiomas, fe, intereses).
- **Competencias y trayectoria**: como hoy, con estilo de ficha técnica (filas, cotas, mono para fechas).
- **Cierre**: silueta familiar de fondo, "Descarga mi currículum", Instagram.
- **Botones**: radio 999 px, `:active` escala 0,97 (160 ms); primario ámbar con texto noche; secundario borde de línea.

## 4. Diseño de página

- Contenedor 1200 px, retícula de 12 columnas, separación 24 px; márgenes laterales 20 px en el celular.
- Espaciado base 4 px: 8 · 12 · 16 · 24 · 32 · 48 · 72 · 120.
- Radios: tarjetas 20 px, imágenes 14 px, etiquetas 999 px. Las líneas de plano siempre rectas (radio 0).
- Ritmo: sección de texto → franja fotográfica → sección de texto. Nunca dos franjas seguidas.

## 5. Jerarquía de proyectos (tu orden)

| Lugar | Proyecto | Tamaño en el bento |
|---|---|---|
| 1 | Galería virtual 3D (+ Gallery Creator) | Grande 2×2, portada de la sección |
| 2 | Diplomas Studio | Alta 1×2 |
| 3 | Hub Providencia · Keypoint | Ancha 2×1, con capturas y la nota "Demo en vivo cuando el servidor del Hub está activo", ubicada bajo la primera fila |
| 4 | Siete Evidencias Bíblicas | Mediana |
| 5 | Naipe Studio | Mediana |
| 6 | Dados 3D | Mediana |
| 7 | Paper Font Studio | Pequeña |
| 8 | Escalafón | Pequeña |
| 9 | Separador de capas | Pequeña, al final |

## 6. Movimiento (nivel L2)

- Curvas: `--ease-out: cubic-bezier(0.23,1,0.32,1)`, `--ease-in-out: cubic-bezier(0.77,0,0.175,1)`.
- Aparición al desplazarse: opacidad 0→1 + `translateY(12px)` → 0, 420 ms ease-out, una vez por elemento, desfase 40–70 ms.
- Portada: las cotas se dibujan una sola vez (trazo SVG, 900 ms); el retrato entra con `clip-path` de abajo hacia arriba.
- Paralaje suave solo en las franjas fotográficas (máx. 6 % de desplazamiento, solo `transform`).
- Tarjetas: al pasar el cursor, la captura se acerca 3 % y aparece un brillo ámbar en el borde (solo con mouse).
- Menú: se compacta al bajar. Nada se anima al usar el teclado.
- Prohibido: animar `width/height/top`, `transition: all`, entrar desde `scale(0)`, `ease-in`, cursor personalizado, secuestrar el desplazamiento.

## 7. Profundidad

Sin sombras grises: la profundidad la dan la luz y las líneas. Tarjeta en reposo: borde `--line`. Elevada: borde
ámbar al 35 % + resplandor `0 0 0 1px` y `0 20px 60px -30px rgba(242,163,58,.35)`. El vidrio esmerilado solo en el menú (≤ 14 px).

## 8. Hacer / no hacer

**Hacer**: fotos reales tuyas como protagonistas; números de catálogo y cotas como detalle de ingeniería; la serif solo
en frases con alma; capturas reales de cada app; textos breves y concretos.
**No hacer**: degradado morado-rosado, emojis como íconos, cifras inventadas, logos falsos, más de 3 afiches juntos,
fondos animados constantes, neón por todas partes (el cian es un hilo, no un tema).

## 9. Adaptación y accesibilidad

- Celular primero: bento → una columna; franjas → 70 vh; tira de fotos con desplazamiento táctil.
- Imágenes WebP en 3 tamaños (`srcset`), carga diferida y **sin metadatos de ubicación**; portada < 250 KB.
- Se conservan: panel de accesibilidad (tamaño, alto contraste, reducir movimiento, fuente legible), ES/EN,
  navegación por teclado, enlace para saltar al contenido y textos alternativos en todas las fotos.
- `prefers-reduced-motion`: solo fundidos de opacidad, sin desplazamientos ni paralaje.
- Meta: Lighthouse ≥ 95 en rendimiento y accesibilidad.
