# Borrador · Guía de publicaciones: el precio del AOVE

> Estado: borrador de contenido (copia ES). Pendiente de revisar tono y cifras antes de cablear.
>
> **Cableado previsto** (seguir receta de AGENTS.md §10):
> - Copy file: `src/data/precio-copy.ts` (interfaz + `es` y luego `en` idéntico)
> - Componente: `src/components/PrecioPage.astro` (patrón `ControlesPage.astro`)
> - Páginas: `src/pages/publicaciones/precio-aove-8-euros-30-euros.astro` + `src/pages/en/publications/why-evoo-prices-differ.astro`
> - Routes: `historiaPrecio` en `src/i18n/config.ts`
> - Entrada en `src/data/historias.ts`: `pageId: "historiaPrecio"`, categoría `herramientas`
> - Imagen: nueva en `src/assets/` (patrón Image widths/sizes) · `imageId` en ui.ts
> - Meta keys en `src/i18n/ui.ts` (ES+EN)
>
> Conexiones internas previstas: porcentajes · controles · etiquetas · aceite-valencia · mundo · palmares · proveedores · encuentros.

---

## meta

- **metaTitle:** ¿Por qué un AOVE cuesta 8 € y otro 30 €? | AOVE & Co
- **metaDescription:** Del árbol a la estantería: rendimiento, elaboración, escala, envase, distribución y marca. Qué explica cada eslabón el precio del AOVE y cómo decidir cuándo merece la pena pagar más.
- **eyebrow:** Publicaciones · Herramientas
- **badge:** Herramientas · El precio cuenta un trabajo
- **h1Lead:** Dos botellas, dos mundos:
- **h1Highlight:** lo que separa un 8 € de un 30 €.
- **lead:** En la misma estantería conviven aceites a 8 y a 30 euros el litro. No es magia ni trampa: cada precio cuenta un trabajo distinto, y algunos eslabones pesan más de lo que imaginas. Esta guía desmonta los seis que hay entre la aceituna y tu cocina, sin caricaturizar a ninguno de los dos precios.
- **heroNote:** Contenido divulgativo original de AOVE & Co, con datos de fuentes públicas citadas al final. No recomendamos marcas concretas ni cobramos por aparecer.

## intro

1. Cuando el aceite en origen se pagaba a más de 8 euros el kilo, la pregunta del precio la hacía todo el mundo. Hoy que vuelve a rondar los 3, la pregunta sigue viva, porque en la estantería la diferencia entre dos virgen extra no la explica el origen solo: hay seis eslabones entre el olivar y tu mesa, y cada uno suma su parte.
2. No vamos a decirte qué aceite comprar. Vamos a explicarte qué paga cada precio, para que la próxima vez que cojas una botella de 8 € y otra de 30 € sepas qué estás comparando de verdad. Spoiler: a veces la compra correcta es la barata.

---

## 01 · Aceituna

- **eyebrow:** 01 · Aceituna
- **title:** El litro caro empieza en el árbol
- **p1:** Un olivar medio rinde en torno a un 20 %: de cada 100 kilos de aceituna salen unos 20 litros de aceite, es decir, unos 5 kilos de fruta por litro. Un temprano cosechado en verde y cuidado al máximo baja al 14–17 %: son 6 o 7 kilos de aceituna por litro. La fruta del aceite caro no solo es más cara: hace falta más.
- **p2:** Y detrás de cada kilo hay trabajo: recolección en vuelo (nunca de suelo), riego cuando toca, poda, y mucha más mano de obra para recoger temprano. La aceituna sana de cosecha temprana se paga bastante más por kilo que la de maduro, porque es la que da aromas, fenoles y esa sensación de vivo en la boca. Si quieres los números técnicos, están en nuestra guía de los porcentajes de la aceituna.
- **items:**
  - **Rendimiento:** Del 14–17 % de un temprano cuidado al 20–23 % de un maduro de más volumen. Menos rendimiento, más kilos por litro, más precio.
  - **Mano de obra:** Recoger en verde y en vuelo cuesta más horas por kilo que esperar a la madurez. El tiempo es parte del precio.
  - **Cuidado del año:** Riego, sanidad y poda de cada campaña dejan huella. Dos años de la misma finca no dan el mismo aceite.
- **callout:** El aceite de 30 € no nace en la almazara: nace en un olivar que da menos fruta y mejor.

## 02 · Almazara

- **eyebrow:** 02 · Almazara
- **title:** La elaboración manda, y también se paga
- **p1:** Entre la aceituna y el depósito, la almazara decide cuánto del trabajo del olivar sobrevive. Molturar en las primeras 24 horas, batidas cortas a temperatura controlada, menos kilos por hora cuando el fruto lo pide: todo eso protege aromas y suma coste de energía y de tiempo. Nuestra guía de controles de almazara explica qué mira el laboratorio en cada paso.
- **p2:** Ojo con una idea falsa: aceite barato no significa elaboración mala. Una gran cooperativa con volumen muele más de lo que cuesta, tiene laboratorio propio y puede ofrecer un virgen extra honesto a precio de supermercado. La diferencia de precio entre una cooperativa y un productor pequeño rara vez está en la calidad de la elaboración: está en el eslabón siguiente.
- **items:**
  - **Tiempo:** Del patio al molino en horas, no en días. Cada día de espera cuesta frescura.
  - **Control:** Temperatura, batidora y velocidad de molienda ajustadas por partida. Más control, más coste.
  - **Laboratorio:** Analizar cada depósito cuesta dinero, y es lo que separa un aceite que sabe lo que es de uno que lo presume.
- **callout:** El aceite barato bien hecho existe. Lo que casi nunca es barato es el aceite de cosecha temprana en botella pequeña.

## 03 · Escala

- **eyebrow:** 03 · Escala
- **title:** Mil litros contra un millón
- **p1:** Aquí está gran parte del secreto. Un productor pequeño que envasa 1.000 litros al año reparte sus costes fijos —análisis, envasado, etiquetado, web, ferias— entre muy pocas botellas. Una cooperativa o envasadora que mueve cientos de miles de litros diluye los mismos conceptos hasta hacerlos casi invisibles. El precio por botella no dice lo que vale el aceite: dice cuántas botellas comparten el papeleo.
- **p2:** Ninguno de los dos negocios es mejor. El pequeño suele apostar por singularidad: variedades locales, tempranos, micro-lotes. El grande ofrece regularidad y precio. El consumidor no elige entre bueno y malo: elige entre dos modelos que hacen cosas distintas.
- **items:**
  - **Costes fijos:** El registro sanitario, el análisis o el diseño de etiqueta cuestan lo mismo para 1.000 botellas que para 1.000.000.
  - **Envases pequeños:** Pedir 3.000 botellas a un vidriero sale a precio de volumen; pedir 500, a precio de artesanía. La escala también está en la fábrica de vidrio.
  - **Riesgo propio:** Quien envasa poco absorbe el golpe de una campaña mala en cada botella. Parte del precio es seguro de vida.
- **callout:** El precio pequeño no siempre es precio grande: a veces es precio repartido entre menos gente.

## 04 · Botella

- **eyebrow:** 04 · Botella
- **title:** El envase y su papeleo
- **p1:** Lo que sostiene la mano también cobra: botella de vidrio oscuro, válvula o corona, caja, etiqueta impresa, lote, fecha de cosecha, registro sanitario y un análisis por partida. En un micro-lote, ese conjunto puede pasar de un euro por botella. En una marca de gran volumen, se queda en céntimos.
- **p2:** Detalle que sorprende a todos: desde el 1 de enero de 2025 el aceite de oliva paga un IVA superreducido del 4 % en España, como el pan o la leche. El precio que ves ya lo lleva dentro; en los años de crisis fiscal se movió del 10 al 2 % y de vuelta, y eso explica parte de los vaivenes de etiqueta de 2023–2024.
- **items:**
  - **Vidrio y cierre:** La botella oscura y el cierre hermético protegen el aceite del enemigo número uno: el tiempo.
  - **Etiqueta honesta:** Cosecha, variedad y origen son información que cuesta compilar y que un buen precio debería poder mostrar. Nuestra guía de la etiqueta sin mitos te dice dónde mirar.
  - **Impuestos:** El 4 % de IVA es ley desde 2025. No es un descuento del fabricante: es el tipo de los alimentos básicos.
- **callout:** De cada euro de packaging en un micro-lote, casi todo es honestidad: vidrio que protege y papel que informa.

## 05 · Camino

- **eyebrow:** 05 · Camino
- **title:** De la bodega a la estantería
- **p1:** Pongamos cifras de diciembre de 2026, porque son ilustrativas: el virgen extra cotiza en origen a unos 3 euros el kilo, cerca de 2,70 € por litro. Ese es el dinero que cobra la almazara a granel, sin botella ni estantería. Si en la tienda pagas 8 €, unos 5 € son camino: envasado, transporte, distribución, margen del supermercado y márgenes de cada eslabón intermedio.
- **p2:** En un aceite especializado a 30 €, la matemática es la inversa: el aceite en sí puede seguir siendo la parte menor del precio. El resto es cómo llega hasta ti y quién te lo cuenta. Y una nota honesta: este año el origen ha caído cerca de un 30 % respecto a 2025, pero el coste de producirlo está entre 3 y 5,3 € por kilo según el tipo de olivar. Producir así está costando dinero, y el precio de etiqueta lo reflejará cuando el camino se ajuste.
- **items:**
  - **Distribución:** Transporte refrigerado en verano, almacenaje sin luz ni calor, plazos de cobro. El aceite frágil cobra su cuidado.
  - **Margen de tienda:** En tienda especializada el productor suele percibir cerca de la mitad del precio de etiqueta. En gran superficie, el reparto es distinto pero también existen.
  - **Sensibilidad del precio:** El precio de origen se mueve a la semana; el de estantería se mueve en meses. No son relojes iguales.
- **callout:** El aceite en sí es la parte pequeña del precio de estantería. Lo demás es el camino, y el camino también se cobra.

## 06 · Nombre

- **eyebrow:** 06 · Nombre
- **title:** Marca, premios y prescripción
- **p1:** La última parte del precio es la que más discusiones de sobremesa levanta. Una marca que compite en concursos, catas en público, diseña packaging y aparece en guías gasta dinero. Parte de ese gasto es información real: un premio significa que un panel independiente cató esa botella y la prefirió frente a cientos. Nuestra guía de premios 2025/26 te permite verificarlo aceite por aceite.
- **p2:** Pero el premio no convierte un aceite en el mejor del mundo, ni es motivo para cobrar el triple. Es prescripción: un punto de partida para quien no sabe por dónde empezar. La prueba de que la marca está haciendo su trabajo es que la etiqueta aguanta preguntas: ¿cosecha del año? ¿variedad? ¿origen? Si el precio lo cuentan los datos y no el diseño, se paga solo.
- **items:**
  - **Premios verificables:** Un concurso con panel publicado vale más que una etiqueta con tres laureles sin fuente. Siempre puedes comprobar qué premio es y de qué año.
  - **Cata en vivo:** Los premios que más valen son los que puedes reprobar en casa: si el aroma te sorprende, la marca ganó algo más que un concurso.
  - **El límite:** Cuando lo único que distingue un aceite de 30 € es la historia y la caja, ya sabes lo que estás pagando. No está mal comprarlo una vez; está mal llamarlo calidad.
- **callout:** La marca buena justifica su precio con datos en la etiqueta. La otra, con adjetivos.

---

## En la tienda: cuatro preguntas y tres escenarios

- **eyebrow:** Herramienta
- **title:** Cómo decidir delante de la estantería
- **intro:** No necesitas saber más de lo que sabes. Necesitas cuatro preguntas y la valentía de elegir según el uso, no según el adjetivo.
- **preguntas:**
  1. **¿Cuánto cuesta el litro?** Compara siempre por litro, nunca por botella: entre 250 ml y 5 L hay marcas que ganan el doble solo con el formato.
  2. **¿De qué cosecha es?** Un AOVE con más de 18 meses en anaquel perdió lo que lo hacía especial, cobre lo que cobre.
  3. **¿Qué variedad y de dónde?** Si la etiqueta lo dice, es aceite que sabe lo que es. Si no, es aceite que espera no preguntarte.
  4. **¿Qué hay verificable?** Un premio con fuente, una DOP o IGP, un panel técnico. Nada de esto es obligatorio para comprar, pero reordena la balanza.
- **escenarios:**
  - **El 8 € bien gastado:** Virgen extra de supermercado con cosecha del año para cocinar y freír a diario, o granel de cooperativa de confianza. Es la compra correcta si tu aceite hace fondo de sartén más que zumo de mesa. No lo sientas como un ajuste: es exactamente para eso.
  - **El 30 € que vale:** Cosecha temprana del año, variedad singular, producción pequeña, envasado reciente y algo verificable (premio de panel, finca identificable). Si lo vas a consumir en crudo —pan con aceite, tomate, salmorejo, un helado— cada céntimo se nota en la boca.
  - **El 30 € de humo:** Botella bonita, sin cosecha, sin variedad, con adjetivos y sin fuente. El diseño puede estar muy bien; el aceite detrás puede estar bien también. Pero tu dinero va a la caja, no al olivar.
- **callout:** En crudo, paga lo que puedas justificar. En la sartén, cosecha reciente y honestidad bastan.

---

## FAQ

- **Q:** ¿El AOVE caro es mejor que el barato?
  **A:** No existe una respuesta universal. Un temprano de cosecha reciente suele tener más aromas y fenoles, pero para freír a diario esa diferencia no se aprecia. Compra por uso: en crudo, lo mejor que te puedas permitir; en cocinar, cosecha y honestidad.
- **Q:** ¿Por qué los precios de súper subieron tanto y no bajan igual?
  **A:** El precio de etiqueta se compone sobre todo de envasado, distribución y márgenes, que se ajustan lentamente. El origen cae a la semana; la estantería, en meses. Si el origen sigue bajo, la etiqueta acabará reflejándolo, con retraso.
- **Q:** ¿Granel o botella?
  **A:** Para cocinar, granel de confianza es una gran compra y suele ser el mejor precio por litro. Para consumir en crudo y guardar, botella cerrada con cosecha reciente: el granel no protege del aire ni de la luz.
- **Q:** ¿Las medallas justifican el precio?
  **A:** Un premio de panel independiente es prescripción, no calidad absoluta. Vale para acercarte a un aceite que no conoces; no vale para justificar por sí solo un triple de precio.
- **Q:** ¿El formato de 250 ml o el de 5 L?
  **A:** Para cocinar y si lo consumes rápido, la garrafa gana. Para el aceite que bebes en crudo, botella pequeña: menos tiempo abierto, menos contacto con aire, mejor última gota.
- **Q:** ¿Por qué el mismo "extra" en dos supermercados difiere 3 €?
  **A:** Marca blanca contra marca de envasadora, distinta escala, distinto reparto con el distribuidor. El aceite en sí puede venir de la misma zona; lo que pagas distinto es el camino.
- **Q:** ¿El aceite barato es peor para la salud?
  **A:** Legalmente, todo virgen extra cumple los mismos criterios. Lo que cambia es la frescura, la intensidad del frutado y la trazabilidad. Para salud, los datos disponibles apuntan al consumo regular de AOVE, no al precio de la botella.
- **Q:** ¿Cuánto debería costar un buen AOVE?
  **A:** Marco honesto de diciembre de 2026: en origen, unos 3 €/kg; envasado y camino suman desde unos 6–8 €/L en supermercado hasta 15–35 €/L en tienda especializada para micro-lotes de temprano. Más allá, que te sepan decir por qué.

---

## CTA

- **ctaTitle:** Del precio al vaso
- **ctaText:** Entender el precio es entender el aceite. La diferencia entre un 8 y un 30 no se lee en la etiqueta: se cata. En nuestros Encuentros mensuales en Valencia la vives en primera persona, con el productor delante y el vaso en la mano.
- **ctaPremios:** Explorar la guía de premios
- **ctaValencia:** Ver la guía de AOVE en Valencia
- **ctaEncuentros:** Apuntarme a un Encuentro

## Método y fuentes

- **methodEyebrow:** Método
- **methodTitle:** Cómo se ha construido esta guía
- **methodItems:**
  1. Marco conceptual: los seis eslabones del precio (materia prima, elaboración, escala, envase, distribución, marca) siguiendo la estructura de costes habitual del sector descrita en la bibliografía técnica del proyecto.
  2. Cifras de origen de diciembre de 2026: precios de referencia de Poolred, Ministerio de Agricultura (MAPA) y Junta de Andalucía para virgen extra (2,5–3,2 €/kg, entre un 29 % y un 43 % por debajo de diciembre de 2025; máximo de la crisis de sequía en diciembre de 2023 por encima de 8,4 €/kg).
  3. Costes de producción de referencia: entre 3 y 5,3 €/kg según tipo de olivar, según estimaciones del sector publicadas en diciembre de 2026 (Acora, Córdoba).
  4. Marco fiscal: IVA superreducido del 4 % para aceites de oliva desde el 1 de enero de 2025 (Agencia Tributaria, art. 91.Dos.1.1.º de la Ley 37/1992, modificado por el RDL 4/2024).
  5. Marco normativo: Reglamento Delegado (UE) 2022/2104 de comercialización de aceites de oliva y criterios del Consejo Oleícola Internacional.
  6. Rendimientos de referencia (14–23 %) y criterios de cosecha: bibliografía técnica y piezas del propio proyecto (porcentajes, controles de almazara, etiqueta).
- **sourceNote:** Los repartos de margen (distribución, tienda) son órdenes de magnitud habituales del sector, no cifras auditadas: cada canal negocia su parte. Ninguna marca ni precio de producto concreto se cita en esta guía.

- **updated:** Actualizado · diciembre 2026
- **breadcrumbHome:** Inicio
- **breadcrumbHistorias:** Publicaciones
- **breadcrumbCurrent:** ¿Por qué un AOVE cuesta 8 € y otro 30 €?

---

## Notas de producción (no publicar)

1. **Tono:** el 8 € no es el malo de la película. El texto le da la vuelta: la compra correcta a menudo es la barata. La pieza humilla solo al humo, no al precio.
2. **Nombres:** ninguna marca concreta. Las cifras de origen y costes son de fuentes públicas y están fechadas; los repartos de margen van como "órdenes de magnitud".
3. **Paridad:** traducir a EN con las mismas keys (`en/publications/why-evoo-prices-differ/`). Primero `es`, luego `en` idéntico (regla ui.ts).
4. **Imagen:** banner de tarea (estantería con dos botellas / báscula y aceituna), patrón `Image widths/sizes`. Evitar generadas con IA si puede ser foto real del entorno del proyecto.
5. **Frescura de datos:** las cifras de origen envejecen rápido; si se publica más allá de marzo de 2027, actualizar la sección 05 con la cotización vigente.
6. **SEO:** intención de búsqueda cubierta: "por qué el aceite de oliva es tan caro", "diferencia precio AOVE", "aceite de oliva caro vs barato", "cuánto cuesta producir aceite de oliva". Sin keyword stuffing: cada cifra una vez.
