# Análisis de `docs/bibliografia.md`: qué estudiar y qué publicar

Documento de trabajo (17-12-2026). Objetivo: convertir una lista de 31 referencias
(1970–2008) en contenido nuevo o en mejoras para las guías existentes, sin copiar
verbatim —la lista es solo un índice de pistas; el texto publicable debe salir de
leer las fuentes primarias— y sin presentar como vigente lo que ya no lo es.

## 1. Naturaleza de la lista (qué es y qué no es)

- Es una **bibliografía de apoyo, probablemente la de un libro técnico**, no un
  corpus leído: hay erratas de transcripción («sujets», «hearth disease»), una
  referencia sin año (Ramírez-Tortosa et al., *J Nutr* 129:2177-2183 = 1999) y
  dos citas vagas («Proceeding del Congreso… CIAS 2008», la web de Dauro de
  Santolaya, hoy muerta). Antes de citar nada hay que localizar el original.
- **Corte temporal brusco: nada posterior a 2008.** Todo lo de salud es
  pre-PREDIMED (2013; republicado 2018) y pre-Reglamento (UE) 432/2012 de
  declaraciones autorizadas. La lista sirve para historia y mecanismos;
  el estado actual de la evidencia debe seguir saliendo de PREDIMED,
  EFSA y revisiones recientes (lo que ya hace `src/data/salud-copy.ts`).
- Mezcla **ciencia revisada por pares, normativa, capítulos de libro
  divulgativo-técnico y ponencias de simposio (Expoliva 89)**. No todas las
  fuentes pesan igual: hay que graduar antes de publicar (ver tabla §3).

## 2. Mapa por clústeres y encaje con la web actual

| Clúster | Fuentes clave | Guías actuales que toca | Hueco detectado |
|---|---|---|---|
| Salud cardiovascular / metabolismo | Keys 1970; Grande Covián 1989; Mataix 1988 y 2001 (libro); Pérez et al. 2001 (trombosis); Pérez et al. 1998 *Circulation*; Ramírez-Tortosa et al. 1999 *J Nutr*; CIAS 2008 | `publicaciones/aceite-oliva-y-salud/` —ya sólida: 432/2012, PREDIMED, revisión paraguas 2024/25— | Falta la **historia**: cómo se llegó de los Siete Países a PREDIMED. Y dos estudios concretos no citados: LDL oxidado (virgen extra vs. refinado) e insulinorresistencia MUFA |
| Salud: diabetes, cáncer, piel | López et al. 2001 (diabetes); Quiles et al. 2001 (cáncer); Gallardo et al. 2001 (piel) —los tres en *Aceite de Oliva Virgen: Nuestro Patrimonio Alimentario* (Mataix ed., 2001) | Salud (diabetes sí; cáncer y piel, no) | Diabetes ya cubierta con evidencia moderna; **piel no existe** como tema; cáncer de 2001 es pre-PREDIMED y observacional: solo historia, nunca afirmación |
| Uso doméstico y fritura | Varela 1994 (COI, *La fritura en aceite de oliva*); Frías & Ruano 1989 (Expoliva); Mataix & Haro 2001 (utilización doméstica) | `publicaciones/freir-con-aove-sin-miedo/` —ya moderna: De Alzaa 2018, Santos 2013, punto de humo 2025— | Falta la **base española clásica** y el capítulo práctico doméstico (reutilizar, filtrar, conservar) con voz propia |
| Calidad organoléptica (cata) | COI t.20/Doc.14 y Doc.15 (1996); COI t.20/Doc.22 (2005, método para Denominación de Origen) | `controles-calidad…` (fisicoquímica), `etiquetas…`, perfiles de maridaje y variedades | **Falta la tercera pata**: el panel de cata. Hoy explicamos acidez/peróxidos/K, pero no cómo se puntúan frutado/amargo/picante ni los defectos (rancio, avinagrado, atrojado…) |
| Normativa de análisis | Reglamento (CE) 2568/91 y Anexo XII; 1989/2003; 640/2008 | Controles, etiquetas, porcentajes (citan «normativa europea» sin detalle) | **Derogados**: 2568/91 fue derogado por el Reglamento Delegado (UE) 2022/2104. Citarlos como historia; la referencia viva es 2022/2104 + método COI vigente |
| Extracción y batido (gramolación) | Di Giovacchino 1991 (centrifugación directa y gramolación, *Riv. Ital. Sost. Grasse*); Cimato et al. 1991 (caracterización del Toscano típico); Mirandola et al. 1989 (*Sistemi qualità*); Burón & García Teresa 1979 | `por-que-tu-almazara-habla-italiano/` (maquinaria, sin proceso), `controles…` y `etiquetas…` (batido 25–30 ºC de pasada) | La **gramolación como decisión** (tiempo × temperatura = rendimiento vs. fenoles/aroma) está ausente; Cimato es inspiración metodológica (cómo se caracteriza un territorio), no datos para Valencia |
| Agronomía de la calidad | Fernández-Escobar et al. 2006, *HortScience* 41:215-219 (exceso de nitrógeno baja la calidad); Ortega 1999 (régimen hídrico y lipogénesis en Arbequina, TFC); Uceda et al. 2004 (calidad, en *El cultivo del olivo*); Mateo-Sagasta 1975 (enfermedades, histórico) | `variedades-de-aceituna/` (agronomía COI solo en 5 fichas; perfiles marcados «orientativos») | Falta el **«cultivar no es destino»**: agua y nitrógeno mueven el perfil dentro de la variedad. Es el puente PERFECTO para justificar por qué las fichas llevan advertencias |
| Denominaciones de origen | Tous & Romero 1994 (aceites catalanes y DO); COI Doc.22 (2005) | Guías de premios (España/Valencia/Andalucía/CLM) —listas, no marco— | Falta explicar **qué protege una DOP** (pliego, control, panel) más allá de la medalla; las guías de premios lo presuponen |

## 3. Graduación rápida de las fuentes

| Fuente | Tipo / año | Vigencia para publicar | Acceso probable |
|---|---|---|---|
| COI Doc.14/15/22 (1996–2005) | Método oficial de panel | **Alta como mecanismo**; verificar revisión vigente del método COI | Archivo documental del COI (solicitar/descargar) |
| Reg. 2568/91 + mods. | Normativa UE | **Derogado (2022/2104)** —solo historia— | EUR-Lex (histórico) |
| Fernández-Escobar et al. 2006 | Artículo *HortScience* | Alta (224 citas); PDF abierto localizado | journals.ashs.org (abierto) |
| Di Giovacchino 1991 | Artículo italiano | Media: pionero; la evidencia de gramolación hoy es mucho mayor (usar como origen, no como prueba) | Hemeroteca especializada; resumen accesible |
| Keys 1970; Grande Covián 1989 | Observacional clásico / ponencia | Historia de la evidencia | *Circulation* 41 Suppl I; Expoliva (difícil) |
| Pérez et al. 1998; Ramírez-Tortosa et al. 1999 | Resumen *Circulation* / artículo *J Nutr* | Media-baja: abstract y ensayo pequeño; citar con límites | PubMed (abstracts) |
| Mataix (ed.) 2001, caps. López/Quiles/Gallardo/Pérez/Mataix&Haro | Libro divulgativo-técnico | Media como mapa de temas; **no** como evidencia 2026 | Biblioteca (CSIC/universitaria) |
| Varela 1994; Frías & Ruano 1989 | Monografía COI / simposio | Media histórica para fritura doméstica | COI (1994); Expoliva 89 (difícil) |
| Ortega 1999 | TFC (Ciudad Real) | Baja como cita pública; útil como pista Arbequina-agua | Archivo universitario |
| Cimato 1991; Mirandola 1989; Burón 1979; Mateo-Sagasta 1975; Santolaya (web) | Caracterización territorial / sistemas de calidad / calidad pre-moderna / sanidad / web muerta | **Archivo**: contexto, no contenido | Variable; Santolaya, irrecuperable |

## 4. Propuestas (priorizadas)

### P0 — Mejoras rápidas sobre guías vivas (bajo riesgo, alto encaje)

1. **Salud — «50 años de evidencia, en una línea de tiempo»** (sección nueva).
   Keys (Siete Países, 1970) → Grande Covián (1989) → Mataix (1988–2001) →
   Pérez/Ramírez-Tortosa (1998–99) → CIAS Jaén (2008) → PREDIMED/EFSA (lo que
   la guía ya cuenta). Cierra con el aviso de método: observacional ≠ ensayo.
   Añadir como evidencia citada-con-límites: virgin extra protege el LDL de la
   oxidación frente al refinado (Ramírez-Tortosa 1999, ensayo pequeño en
   enfermedad vascular periférica) y MUFA/insulinorresistencia (Pérez 1998,
   solo abstracto de congreso: tratar como pista, no como prueba).
2. **Frito — nota histórica española + bloque doméstico.** Abrir el método con
   Varela (COI, 1994) y Frías & Ruano (1989) como «esto ya se estudiaba aquí» y
   sumar de Mataix & Haro (2001) el capítulo práctico que falta: filtrar,
   no mezclar tandas, guardar oscuro y fresco, cuándo retirar. Sin tocar las
   cifras modernas (De Alzaa/Santos) que ya sostienen la guía.
3. **Controles — la pata que falta: el panel.** Sección «El tercer análisis es
   una nariz entrenada»: cómo un panel COI puntúa atributos y defectos con
   medianas (frutado/amargo/picante; defecto = 0 en virgen extra) y por qué un
   aceite puede pasar la química y no ser virgen extra en boca. Actualizar la
   cita normativa: 2568/91 derogado → Reglamento Delegado (UE) 2022/2104.
4. **Variedades — caja «Cultivar no es destino».** Con Fernández-Escobar 2006
   (exceso de nitrógeno → peor calidad) y Ortega 1999 (agua en Arbequina):
   regadío, clima y fertilización explican que dos Picual de cosechas distintas
   no sepan igual. Refuerza, con causa, la advertencia que las fichas ya llevan.
5. **Máquina/almazaras — gramolación en tres líneas.** Di Giovacchino (1991) es
   el origen de la centrifugación directa: rendir más en el batido (más tiempo
   o temperatura) suele pagarse en fenoles y aroma, aunque una subida moderada
   puede incluso extraer más fenol al principio — por eso es una decisión de
   almazarero, no una receta. Una frase en «máquina» y el detalle en
   «controles» (donde ya se cita el batido 25–30 ºC) como decisión, no como dato.
6. **Premios — qué protege una DOP.** Dos párrafos con Tous & Romero (1994) y
   el método COI para DO (2005) en la guía de palmarés: pliego, control y panel
   frente a medalla de concurso. Hilo natural hacia las guías por territorio.

### P1 — Publicaciones nuevas (una por clúster, máx. 2 al año)

7. **«Así trabaja un panel de cata (COI)»** — la candidata más fuerte. Fuente:
   COI Doc.14/15/22 + la experiencia de mini-cata de maridaje. Estructura:
   selección/entrenamiento del catador, sala y copa, medianas, defectos con
   nombre llano, y «hazlo en casa» conectando con encuentros. Diferencia la
   web de cualquier lista de premios.
8. **«Aceite y piel»** — desde Gallardo et al. (2001), con cortafuegos claro:
   uso cosmético/topical vs. ingerido, qué puede decir una etiqueta cosmética
   y qué NO puede prometer un AOVE como alimento. Tema buscado, cero cobertura
   actual, riesgo controlado si se separan cosmética y salud.
9. **«Agua, nitrógeno y carácter»** — agronomía de la calidad para público
   general (productores y curiosos): Fernández-Escobar 2006 como pieza central,
   Ortega 1999 como caso Arbequina, Uceda 2004 como marco. Enlaza variedades,
   controles y territorio valenciano (secano vs. regadío).

### P2 — Archivo (no publicar tal cual)

- **Cáncer (Quiles et al. 2001)**: solo como nota histórica dentro de la línea
  de tiempo de salud, con el aviso de que la evidencia actual la/la matiza.
  Nunca como titular.
- **Mateo-Sagasta 1975** (enfermedades del olivo): fitosanidad de hace 50 años;
  solo si algún día nace una sección de olivar histórico.
- **Cimato 1991 / Mirandola 1989 / Burón 1979**: inspiración metodológica
  (caracterizar un territorio como hizo Toscana) para un futuro estudio propio
  de perfiles valencianos —no contenido transferible—.
- **Santolaya/Dauro**: descartar (URL muerta, sin autoría verificable).

## 5. Riesgos y lista de verificación antes de publicar

- [ ] Localizar texto completo o abstract de cada fuente citada; si solo hay
      referencia (Pérez 1998, Frías 1989), citarla como pista histórica.
- [ ] Sustituir 2568/91 por el Reglamento Delegado (UE) 2022/2104 en controles
      y etiquetas; comprobar el método organoléptico COI vigente (no el de 1996).
- [ ] Salud: ninguna frase nueva sin pasar por el filtro 432/2012 y por
      «asociación ≠ causalidad» en pre-PREDIMED.
- [ ] Fritura: no resucitar límites de polares de los 90 sin contrastar con la
      referencia actual de hostelería que la guía ya usa (25 %).
- [ ] Declarar siempre el método «síntesis original, sin reproducir textos»,
      como en el resto de guías, y añadir cada fuente a su `Bibliografía esencial`.
- [ ] Las referencias italianas (Di Giovacchino, Cimato) se leen en original o
      se resumen desde revisiones abiertas; no traducir de oídas.

## 6. Orden sugerido de ejecución

1. P0-3 (panel en controles) y P0-4 (caja en variedades): cierran huecos reales
   de guías ya enlazadas desde el hub.
2. P0-1 (línea de tiempo en salud) y P0-2 (nota histórica en frito).
3. P1-7 (guía del panel) como publicación nueva del trimestre, enlazada desde
   maridaje (mini-cata) y controles.
4. P1-8 «Aceite y piel» solo con revisión de alegaciones cosméticas previa.
