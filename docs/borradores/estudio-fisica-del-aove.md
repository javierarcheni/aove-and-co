# Estudio y borrador · Guía: La física del AOVE

> **Fuente madre:** «The Physics of Olive Oil», Sergey Parnovsky (Univ. de Kiev) y A. A. Varlamov (CNR-SPIN, Roma), arXiv:2601.00017v1 [physics.app-ph], diciembre 2025. **Ojo:** es un preprint (sin revisión por pares aún) escrito por dos físicos — un astrofísico y un investigador de condensed matter romano — a partir de las visitas al Museo del Aceite de Monte San Savino (Toscana). Citable como arXiv preprint, con esa matiza de honestidad.
>
> **Qué es este documento:** estudio de la fuente + borrador de guía para el hub, patrón `precio-copy.ts`. Categoría prevista: **Estándares** (o «Cata y cocina» si el ángulo final es más doméstico). Conexiones internas: controles · porcentajes · etiquetas · frito · superintensivo.

---

## La tesis de la guía (y por qué es única)

Todas las guías del mundo explican el AOVE con química (acidez, polifenoles) o con agronomía (variedades, cosecha). Nadie lo explica con **física** — y resulta que la física responde las preguntas que el consumidor sí se hace en la cocina: *¿por qué el aceite flota en la vinagreta? ¿por qué la abuela dejaba decantar un día entero? ¿por qué la almazara moderna tiene esa turbina que ruge? ¿por qué mi aceite "sabe a agua" si le quedó agua dentro?*

La respuesta está en tres leyes de hace más de un siglo, y en un número delicioso: **una gota de agua "cae" dentro del aceite a 2 mm por minuto — 12 cm por hora.** Ese número explica por sí solo la mitad de la historia del AOVE.

## Lo que dice el paper (verificado, con números)

### La composición de partida

- 100 kg de aceituna contienen **12–18 kg de aceite** (según variedad, lugar y año), **35–50 % de agua**, y el resto es sólido (piel, hueso, pulpa) = la sansa/orujo.
- Nota de coherencia con el proyecto: nuestra guía de porcentajes usa rendimientos industriales de 14–23 %. El rango del paper (12–18 kg por 100 kg) es compatible pero más conservador — en la guía del consumidor usaremos los datos propios y citaremos el rango del paper con contexto (variedad, clima, madurez).
- La sansa sigue teniendo aceite: de ahí el **lampante** (el nombre viene de las lámparas: Plinio: "el primer aceite es para comer; el resto, para las lámparas") y hoy la extracción con hexano → aceite de orujo refinado. El paper da la etimología y la cita romana: regalo para la guía de etiquetas.

### Las cuatro etapas y su física

1. **Lavado y molienda.** Antes: molino de piedra de 750 kg tirado por animales. Ahora: cuchillas girando a ~4.000 rpm que en 15 minutos hacen la pasta y, de paso, favorecen la coalescencia de gotitas de aceite en gotas mayores (preparación para la separación). Dato fino: las cuchillas dañan menos hueso y piel que los martillos → más clorofila → color más verde.
2. **Batidora (la sansa).** Homogeneización + coalescencia.
3. **Separación.** Antes: prensas hidráulicas con capachos de fibra. Ahora: el "decanter" — un separador centrífugo horizontal que gira a 3.000–3.500 rpm, generando aceleraciones de **1.000–4.000 g** en la pared del tambor: lo pesado (agua y sólidos) hacia fuera, el aceite hacia el eje (empujado por el principio de Arquímedes, que gana a la fuerza centrífuga dentro de la fase acuosa). Un tornillo sinfín gira a velocidad ligeramente distinta y expulsa los sólidos.
4. **Limpieza final.** Segundo separador (vertical) que elimina las gotitas de agua más pequeñas, filtrado, y envasado **en atmósfera de nitrógeno** para que el aceite no toque oxígeno.

### La física de las gotas (el corazón del paper)

- **Densidad:** aceite ~0,91 g/cm³ vs agua 1,00 — solo un 9 % de diferencia. Por eso el aceite flota, pero **lento**.
- **La ley de Hadamard–Rybczynski (1911, independientemente, francés y polaco):** velocidad de ascenso/descenso de una gota en un fluido, que para esfera rígida reduce a Stokes. Aplicada al AOVE:
  - Burbuja de 0,2 mm en agua: sube a 3,3 cm/s.
  - Gota de aceite de 0,2 mm en agua: **16,5 veces más lenta** (2 mm/segundo, 12 cm/minuto).
  - Gota de agua de 0,2 mm **dentro del aceite**: la más lenta de todas — la viscosidad del aceite es ~80 veces la del agua → **0,035 mm/s = 2 mm por minuto = 12 cm por hora**.
  - Y la velocidad cae con el cuadrado del radio: una gota de 0,1 mm sube a 0,5 mm por minuto. La mitad de pequeña, cuatro veces más lenta; diez veces más pequeña, cien veces más lenta.
- **Por qué la decantación tradicional duraba días:** si no esperabas, quedaba agua mezclada con el aceite; si esperabas demasiado, el aceite en contacto con el aire se oxidaba. **La ventana de la calidad estaba entre la lentitud de las gotas y el reloj de la oxidación.** La centrifuga rompe el dilema multiplicando la g efectiva por miles.
- **La coalescencia (por qué se batió la pasta):** Lord Rayleigh (s. XIX) y Yakov Frenkel (1946): el tiempo de fusión de dos gotas τ ~ η·r/σ (viscosidad × radio / tensión superficial). Batir acerca gotas para que se fundan en gotas mayores que flotan más rápido. La centrifugadora vertical moderna permite separar hasta las gotitas que no llegaron a fusionarse — pero la batidora sigue ahí "por respeto al oficio" (y porque ayuda).
- **La ley de Darcy (1856) en el decanter:** el aceite atraviesa la capa porosa de sansa como un fluido a través de un medio poroso; el caudal es proporcional a la diferencia de presión — y la centrífuga genera presiones cientos de veces mayores que una prensa tradicional. La misma ley que gobierna el café espresso y la extracción de petróleo.
- **El tamaño de mercado que la física hizo posible:** el EVOO italiano ~220.000–260.000 t/año (2.500 M$); el mercado mundial 22.300 M$ (2022) → 33.100 M$ (2030). Sin centrifugadora, esa escala era imposible con el dilema gotas/oxidación resuelto a mano.

### Las conexiones con lo que ya tienes publicado

- **Controles de almazara:** la guía técnica de la almazara, ahora con el *porqué físico* de cada máquina (g efectivas, Darcy, Arquímedes).
- **Porcentajes de la aceituna:** la composición agua/aceite/sólido de partida (12–18 kg por 100 kg; 35–50 % agua) es la puerta física del rendimiento.
- **Etiquetas sin mitos:** la etimología de "lampante" (Plinio) y el aceite de orujo con hexano — el eslabón entre la física de la separación y lo que dice la etiqueta.
- **Frito sin miedo:** el aceite de la sartén también es física (densidad, convección, el punto de humeo) — posible segunda pieza si esta funciona.
- **Superintensivo:** el paper remata con el tamaño de mercado mundial (22.300 → 33.100 M$) — la razón por la que la centrifugadora y el seto son la misma historia: la escala exige eficiencia.
- **Oleoturismo (bonus):** el paper nace del **Museo del Aceite de Monte San Savino** (Toscana), fundado por Lauro Morettini. Un museo del aceite visitable es exactamente el formato de actividad que cabe en tu calendario de Encuentros.

---

## Esqueleto para la publicación

1. **Eyebrow:** Publicaciones · Estándares · **Badge:** Estándares · La física de tu botella
2. **H1:** «Por qué el aceite flota lento:» / highlight «la física que gobierna tu AOVE.»
3. **Lead:** Entre la aceituna y tu botella hay una historia de gotas que se mueven demasiado despacio y máquinas que las apuran. Dos físicos la han contado; esta guía la traduce a tu cocina.
4. **Secciones:**
   - 01 · La cuenta de la aceituna (12–18 kg por 100 kg; agua 35–50 %; la sansa y el lampante)
   - 02 · El enemigo invisible (oxidación: el dilema de la decantación tradicional — esperar más es limpiar más y oxidar más)
   - 03 · Las gotas lentas (Hadamard–Rybczynski en lenguaje de cocina: 12 cm por hora; la mitad de pequeña, cuatro veces más lenta)
   - 04 · La turbina (el decanter: 3.500 rpm, 1.000–4.000 g; Arquímedes contra la centrífuga; Darcy y el café)
   - 05 · El baño de nitrógeno (el envasado sin oxígeno: el final de la historia física)
   - 06 · Física en tu cocina (herramienta: por qué flota la vinagreta; por qué no batas a muerte; por qué el aceite "sabe a agua"; el vaso de cata a 28 °C como física aplicada)
5. **FAQ** (6): ¿Por qué flota el aceite? · ¿Por qué la almazara "ruge"? · ¿Qué es el lampante de verdad? · ¿Por qué ya no se deja decantar días? · ¿El nitrógeno es química rara? · ¿Puedo separar el aceite de mi casa en casa?
6. **CTA:** controles · etiquetas · encuentros
7. **Método y fuentes:** arXiv:2601.00017v1 (preprint, con matiza); Hadamard 1911 y Rybczyński 1911; Frenkel 1946; Darcy 1856; Plinio el Viejo, *Naturalis Historia* XV; piezas del proyecto (porcentajes, controles, etiquetas, frito).

---

## Notas de producción (no publicar)

1. **Honestidad de fuente:** el paper es preprint de arXiv (no revisado por pares). Citarlo como tal y apoyar las afirmaciones clave en las fuentes históricas que él cita (Hadamard/Rybczyński, Frenkel, Darcy), que sí son canónicas. Los físicos son de Kiev y Roma — la historia de dos físicos enamorados de un museo toscano es parte del relato y es verificable.
2. **Matemática al mínimo:** las tres fórmulas del paper (Hadamard–Rybczynski, Frenkel, Darcy) se citan por su **consecuencia numérica** (12 cm/hora; la mitad de pequeña → cuatro veces más lenta), no como ecuaciones. El lector objetivo no quiere ecuaciones; quiere entender por qué la abuela esperaba un día.
3. **Los números propios mandan:** para el rendimiento (12–18 vs 14–23 %) usar los datos de la guía de porcentajes y citar el rango del paper como "según variedad y año".
4. **El gancho viral es la cita:** *"Una gota de agua cae dentro del aceite a 2 mm por minuto. Ese número solo explica por qué tu abuela dejaba decantar la aceituna un día entero."* — es el tipo de frase que se comparte.
5. **Imagen:** la sala del decanter de una almazara real del entorno del proyecto (Valencia/CV), no IA; alterna el plano de la báscula si hay visita.
6. **Paridad:** traducir a EN con las mismas keys si se publica.
7. **Fecha de datos:** tamaño de mercado (22,3 → 33,1 M$) es de 2022–2030 (estimación); actualizar si la guía vive años.
