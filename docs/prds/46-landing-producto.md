# PRD-de-fase 47 — La página de presentación como producto

**Estado:** cerrada
**Fecha de apertura:** 2026-11-22
**Fecha de cierre:** 2026-11-30

**Rama:** `fase-47-landing` (sale de `fase-46-invitaciones`: el botón
«Solicitar invitación» ya existe allí)
**Petición:** del usuario, 2026-11-21, con una página de referencia adjunta
(retícula técnica, etiquetas monoespaciadas entre corchetes, tarjetas
numeradas, mucho blanco): «creo que podemos mejorar el diseño y las secciones;
el hero debería mostrar como mockeados en desktop una poligonal, y una pantalla
de mobile donde se vea uno de los gráficos de control de asentamientos. Algo
llamativo. Diseño limpio pero muy profesional. Para las demás secciones, debe
parecer landing de SaaS, no debe presentar tantas capturas, más bien diseños,
ilustraciones. Que el copy describa las funciones valiosas, no como
presentando el proyecto. Por ejemplo no hay que decir que fue contrastado con
carteras reales. Haz de cuenta que es landing de una SaaS terminada».
Después, sobre la Universidad Distrital: **una franja bajo el hero**.
**Módulo:** `src/app/page.tsx` y `src/components/landing/`.

> **Divergencias de la implementación:**
>
> - **Los dos dispositivos son SVG enteros**, no HTML dentro de un marco: así
>   escalan con el ancho sin transformar, y el texto sigue siendo texto. El
>   escritorio lleva su barra de navegador en HTML.
> - **Detrás del hero, curvas de nivel** (`curvas-de-nivel.tsx`), con una
>   curva índice cada cinco como en un plano. El PRD no las pedía.
> - **Torre Alameda sale del motor** (decisión 4), por el mismo camino que el
>   guardado de una visita: no hizo falta fijar la serie.
> - **El cuerpo del teléfono es negro en los dos temas** (con `--color-black`);
>   con la tinta se volvía claro en oscuro. La banda del cierre sí se invierte:
>   en oscuro queda clara.
> - **Verificación en pantalla** en local: claro y oscuro a 1440, móvil a 390
>   sin desborde, la animación a mitad del trazo y sin ella con «reducir
>   movimiento», sin errores en consola.

## Qué cambia frente a la Fase 45

| Fase 45 | Fase 47 |
|---|---|
| Mención de la universidad en el hero, con el escudo grande | Franja bajo el hero, donde una SaaS pone los logos de clientes |
| Una tarjeta con la poligonal al lado del titular | El producto en dos dispositivos: escritorio con la poligonal y teléfono con la gráfica de asentamientos |
| Cuatro capturas del manual | Ninguna captura: ilustraciones dibujadas en SVG con la identidad de la app |
| Copy que presenta el trabajo («contrastado con carteras reales») | Copy de producto: qué hace cada función por quien mide |

## Enfoques considerados

- **A. Los dispositivos y las ilustraciones son componentes (elegido).** Un
  marco de navegador y uno de teléfono hechos con HTML y CSS, y dentro una
  versión simplificada de la pantalla real, dibujada en SVG con los datos que
  calcula el motor. Nítido a cualquier tamaño, en claro y en oscuro, sin
  imágenes que pesen ni que se queden viejas.
- **B. Capturas reales dentro de marcos.** Más fiel, pero es justo lo que el
  usuario pidió evitar, y a tamaño de hero el texto de una captura no se lee.
- **C. Ilustraciones generadas como imagen.** Rompen con la identidad de la
  app y no siguen al tema oscuro.

## Decisiones

1. **Identidad de TopoField, gramática de la referencia.** Papel, tinta y el
   amarillo «mira»; Barlow y Barlow Semi Condensed. De la referencia se toma
   la retícula fina, las etiquetas técnicas en monoespaciada entre corchetes
   (`[ CAMPO → INFORME ]`), las tarjetas de borde fino y numeradas solo donde
   hay una secuencia de verdad, y el blanco generoso. No se toma su azul.
2. **Encabezado:** logo, enlaces a las secciones (Funciones, Módulos,
   Informes), el selector de tema, «Iniciar sesión» y «Solicitar invitación».
   En el teléfono, solo el logo y «Iniciar sesión».
3. **Hero:** titular a la izquierda y, a la derecha, el párrafo y los dos
   botones (como la referencia). Debajo, a todo el ancho, el **escritorio**
   —la pantalla de ajuste de una poligonal: el veredicto (error angular,
   cierre lineal, precisión, «Tercer orden»), la tabla de lados y el dibujo—
   y, montado sobre su esquina, el **teléfono** con el panel de un lugar: el
   semáforo, el asentamiento máximo y la gráfica de tendencia con los
   umbrales. Un solo movimiento al cargar: la poligonal se traza y la curva de
   asentamientos se dibuja. Con «reducir movimiento», todo quieto.
4. **Los datos de los dispositivos los calcula el motor:** la poligonal V10
   (Fase 45) y Torre Alameda, el lugar simulado de la demo. Si para Torre
   Alameda armar el historial cuesta más de lo que aporta, la serie se fija en
   un archivo de datos con una prueba que la compara con el motor.
5. **Franja de la universidad,** bajo el hero: el escudo a una tinta (el de la
   Fase 45) y «Desarrollado como trabajo de grado en Ingeniería Topográfica ·
   Universidad Distrital Francisco José de Caldas».
6. **Secciones**, en este orden:
   1. **Del campo al informe** — tres pasos numerados, porque son una
      secuencia: *Captura* (libretas por armada, validación al escribir),
      *Cálculo* (ajuste, compensación, orden detectado, en vivo), *Informe*
      (PDF y Excel con fórmulas). Cada uno con su ilustración.
   2. **Módulos** — Poligonales, Nivelación, Control de asentamientos: una
      ilustración por módulo (la poligonal con su error de cierre exagerado,
      el perfil de una nivelación con ida y vuelta, la curva de un punto que
      cruza un umbral) y tres o cuatro funciones concretas de cada uno.
   3. **Validación en tiempo real** — una ilustración de una lectura fuera de
      tolerancia marcada al escribirla, y las capas de validación en frases.
   4. **Informes que se pueden auditar** — una hoja de cálculo dibujada con
      una celda seleccionada y su fórmula a la vista, junto a la portada del
      PDF.
   5. **Cierre** — «Solicitar invitación» y una línea sobre cómo funciona
      el acceso.
   6. **Pie** — logo, enlaces y el crédito del trabajo de grado.
7. **Copy de producto, en segunda persona de usted** como el resto de la
   app: qué gana quien mide. Sin «trabajo de grado» fuera de la franja y del
   pie, sin «carteras reales», sin «monografía».
8. **Sin capturas del manual en la página.** `src/lib/landing/contenido.ts` y
   su prueba de capturas salen; si los textos de las secciones viven en un
   archivo, vive ahí.
9. **Acciones:** «Solicitar invitación» es la principal en todas partes;
   «Iniciar sesión», la secundaria.

## Qué no entra

- Precios, testimonios, cifras de uso o logos de clientes: no hay, y no se
  inventan.
- Animaciones al hacer scroll, carruseles, video.
- Una versión en inglés.

## Criterios de aceptación

- El hero muestra el escritorio con la poligonal y el teléfono con la
  gráfica de asentamientos, legibles a 1280 px, y se apilan bien a 390 px.
- La franja de la universidad está bajo el hero, con el escudo, en claro y en
  oscuro.
- Ninguna captura de pantalla en la página.
- Sin desborde horizontal a 320 y 390 px; foco visible con teclado; las
  ilustraciones tienen nombre accesible o son decorativas (`aria-hidden`).
- Con sesión, `/` sigue llevando al dashboard.
- `npm run typecheck`, `npm run lint`, `npm test` y `npm run build` pasan.

## Pruebas mínimas

- La poligonal del escritorio sigue saliendo del motor
  (`poligonal-ejemplo.test.ts`).
- La serie del teléfono sale del motor, o coincide con él (decisión 4).

## Documentación

- Manual, «Primeros pasos»: la captura 01 (la presentación) cambia.
- Doc técnica: el árbol de `src/components/landing/` y la tabla de pruebas.
