# Manual de Prompts de Imágenes e Ilustraciones Médicas (AISO v3.1)
## Dr. Pedro Emmanuel Fragoso Barrios — Cirugía General y Trasplante Renal
**Ciudad:** Ciudad Valles, San Luis Potosí

**Extensión de archivo obligatoria: `.jpg` exacto.** El código de `/data` referencia cada imagen como `/images/{categoria}/{slug}.jpg` — al generar y nombrar las imágenes reales, usa exactamente esa extensión (no `.jpeg`, no `.png`). Un desajuste de extensión rompe la imagen en silencio (ya ocurrió en un sitio real de este proyecto).

Cada prompt indica entre paréntesis la ruta de archivo exacta a la que corresponde en el sitio (`public/images/...jpg`).

**Nota de discreción clínica (AGENTS.md §5):** cirugía general no tiene el mismo tipo de contenido sensible que otras especialidades, pero igual aplica: nombrar el diagnóstico real en cada prompt, mantener contexto corporal en anatomía (silueta de referencia, nunca corte aislado sin ubicación reconocible), mostrar malestar real visible en fotos de síntomas, y mostrar el procedimiento en acción en servicios cuando no sea gráfico. Cero sangre visible, cero tejido expuesto de forma realista, cero quirófano abierto explícito, cero rostros de pacientes reales o reconocibles.

---

## 🤖 PROMPT INICIAL DE CONTEXTO MASTER

```text
Rol: Experto en generación de imágenes e ilustraciones médicas fotorrealistas de nivel premium para marketing de salud de Cirugía General y Trasplante Renal.
Tono: Preciso, técnico y de autoridad quirúrgica — editorial y confiable, nunca gráfico, pero SIEMPRE representando el padecimiento/procedimiento real, nunca una escena tan genérica que no comunique la condición.
Estilo: Renders 3D anatómicos esquemáticos (órganos/estructuras representados de forma educativa, con silueta corporal de referencia, nunca heridas abiertas ni tejido expuesto) para enfermedades; fotografía clínica de instrumental quirúrgico ordenado o del procedimiento/estudio en acción para servicios; fotografía editorial de una persona real mostrando el malestar del síntoma (gesto de incomodidad genuino) para síntomas.
Identidad visual OBLIGATORIA (paleta real del logotipo del doctor): ámbar quirúrgico (#f7a940), carbón (#2e2b2d), fondo blanco cálido — nunca mezclar con acentos saturados ajenos a la marca.
Restricciones: Cero sangre, cero tejido expuesto de forma realista, cero quirófano abierto explícito, cero rostros de pacientes reales o reconocibles, cero texto superpuesto. Prohibidos hologramas, neones, HUDs futuristas.
Formato: JPG horizontal de aspecto 16:10 (--ar 16:10 --v 6.0).

Color Palette: Ámbar (#f7a940), carbón (#2e2b2d), blanco cálido de fondo.
Composition: Centrada, calmada, espacio negativo generoso.
Suffixes: realistic medical CGI or high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, sci-fi, text, watermark, signature, blood, gore, exposed tissue, real identifiable patient, real x-ray.

Estas son instrucciones, no hagas imágenes todavía.
```

---

## 🩺 SECCIÓN 1: ENFERMEDADES

### 1. Apendicitis (`public/images/diseases/apendicitis.jpg`)
```text
Contexto clínico: Apendicitis Aguda (inflamación del apéndice).
Render 3D anatómico de un torso/abdomen en silueta translúcida mostrando el ciego y el apéndice en el cuadrante inferior derecho, con un acercamiento a la zona inflamada — silueta del torso visible alrededor para contexto de ubicación.
Color Palette: Ámbar (#f7a940), carbón (#2e2b2d), blanco de fondo.
Composition: Silueta de torso completa, apéndice señalado en el cuadrante inferior derecho, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, exposed tissue.
```

### 2. Litiasis Vesicular (`public/images/diseases/litiasis-vesicular.jpg`)
```text
Contexto clínico: Litiasis Vesicular (cálculos biliares).
Render 3D anatómico de un torso en silueta translúcida mostrando la vesícula biliar con 2-3 cálculos redondeados visibles en su interior — silueta del torso visible para contexto de ubicación.
Color Palette: Ámbar (#f7a940), carbón (#2e2b2d), blanco de fondo.
Composition: Silueta de torso, vesícula centrada en el acercamiento, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

### 3. Colecistitis Crónica Litiásica (`public/images/diseases/colecistitis-cronica-litiasica.jpg`)
```text
Contexto clínico: Colecistitis Crónica Litiásica.
Render 3D anatómico de la vesícula biliar en silueta de torso, pared engrosada con textura irregular y cálculos en su interior, tono de inflamación crónica sutil — silueta corporal visible para contexto.
Color Palette: Ámbar (#f7a940) acento de inflamación, carbón (#2e2b2d), blanco de fondo.
Composition: Silueta de torso, vesícula centrada, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 4. Gastroenteritis (`public/images/diseases/gastroenteritis.jpg`)
```text
Contexto clínico: Gastroenteritis.
Fotografía editorial cálida de una persona adulta sentada en el borde de la cama sosteniendo su abdomen con gesto de malestar genuino (ceño fruncido, postura encorvada), vaso de agua cerca.
Color Palette: Ámbar (#f7a940) en fondo/vestuario, tonos de piel naturales, blanco cálido.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 5. Enfermedad por Reflujo Gastroesofágico (`public/images/diseases/reflujo-gastroesofagico.jpg`)
```text
Contexto clínico: Enfermedad por Reflujo Gastroesofágico (ERGE).
Render 3D anatómico de un torso en silueta translúcida mostrando el esófago y la unión con el estómago, con una válvula débil resaltada en ámbar y una flecha sutil indicando reflujo hacia arriba — silueta corporal visible para contexto.
Color Palette: Ámbar (#f7a940), carbón (#2e2b2d), blanco de fondo.
Composition: Silueta de torso, unión esófago-estómago centrada, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

### 6. Hernias (`public/images/diseases/hernias.jpg`)
```text
Contexto clínico: Hernias (inguinales, umbilicales y ventrales).
Render 3D anatómico de un abdomen en silueta translúcida mostrando un segmento de pared abdominal con una protrusión herniaria claramente delimitada — silueta corporal completa visible para contexto de ubicación.
Color Palette: Ámbar (#f7a940) zona herniaria, carbón (#2e2b2d), blanco de fondo.
Composition: Silueta de abdomen completa, zona herniaria señalada, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 7. Pie Diabético (`public/images/diseases/pie-diabetico.jpg`)
```text
Contexto clínico: Pie Diabético.
Fotografía editorial discreta de manos de un profesional de salud revisando cuidadosamente un pie con una venda limpia en el talón, encuadre que sugiere atención médica cuidadosa, sin mostrar la herida directamente.
Color Palette: Ámbar (#f7a940) en fondo, tonos de piel naturales, blanco clínico.
Composition: Centrada, encuadre discreto, espacio negativo generoso.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, graphic detail, blood, real identifiable patient.
```

### 8. Úlceras Pépticas (`public/images/diseases/ulceras-pepticas.jpg`)
```text
Contexto clínico: Úlceras Pépticas.
Render 3D anatómico de un torso en silueta translúcida mostrando el estómago con una pequeña zona ulcerada resaltada en ámbar sobre su pared interna — silueta corporal visible para contexto, representación educativa no gráfica.
Color Palette: Ámbar (#f7a940) zona ulcerada, carbón (#2e2b2d), blanco de fondo.
Composition: Silueta de torso, estómago centrado, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 9. Estreñimiento Crónico (`public/images/diseases/estrenimiento-cronico.jpg`)
```text
Contexto clínico: Estreñimiento Crónico.
Fotografía editorial cálida de una persona adulta sentada con gesto leve de incomodidad abdominal, mano sobre el vientre, en un entorno doméstico luminoso.
Color Palette: Ámbar (#f7a940) en vestuario/fondo, tonos de piel naturales.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 10. Enfermedad Diverticular (`public/images/diseases/enfermedad-diverticular.jpg`)
```text
Contexto clínico: Enfermedad Diverticular (diverticulosis y diverticulitis).
Render 3D anatómico de un segmento de colon en silueta de torso, con varias pequeñas bolsas (divertículos) visibles en su pared, una de ellas resaltada en ámbar indicando inflamación — silueta corporal visible para contexto.
Color Palette: Ámbar (#f7a940) divertículo inflamado, carbón (#2e2b2d), blanco de fondo.
Composition: Silueta de torso, segmento de colon centrado, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 11. Enfermedad Renal Crónica (`public/images/diseases/enfermedad-renal-cronica.jpg`)
```text
Contexto clínico: Enfermedad Renal Crónica.
Render 3D anatómico de un torso en silueta translúcida mostrando ambos riñones, uno de ellos con textura reducida/pálida indicando pérdida de función — silueta corporal completa visible para contexto, tono educativo y esperanzador, no alarmista.
Color Palette: Ámbar (#f7a940) acento, carbón (#2e2b2d), blanco de fondo.
Composition: Silueta de torso, riñones centrados, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 12. Tumores de Tejidos Blandos (`public/images/diseases/tumores-de-tejidos-blandos.jpg`)
```text
Contexto clínico: Tumores de Tejidos Blandos (quistes y lipomas).
Render 3D anatómico de un brazo o torso en silueta translúcida mostrando una pequeña masa redondeada bajo la piel (lipoma/quiste), de bordes definidos y aspecto benigno — silueta corporal visible para contexto.
Color Palette: Ámbar (#f7a940) masa, carbón (#2e2b2d), blanco de fondo.
Composition: Silueta corporal, masa centrada en el acercamiento, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

---

## 🛠️ SECCIÓN 2: SERVICIOS

### 1. Trasplante Renal (`public/images/services/trasplante-renal.jpg`)
```text
Contexto clínico: Trasplante Renal (alta especialidad real del Dr. Fragoso).
Fotografía clínica editorial de un equipo quirúrgico en quirófano moderno y luminoso, manos enguantadas preparando instrumental especializado junto a un contenedor de preservación de órganos, momento previo al procedimiento, sin detalle gráfico.
Color Palette: Ámbar (#f7a940), metal quirúrgico realista, blanco de quirófano.
Composition: Equipo e instrumental centrados, espacio negativo generoso, sin rostros identificables.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail, real identifiable patient.
```

### 2. Colecistectomía Laparoscópica (`public/images/services/colecistectomia-laparoscopica.jpg`)
```text
Contexto clínico: Colecistectomía Laparoscópica.
Fotografía clínica editorial de manos enguantadas de un cirujano operando una torre de laparoscopia (monitor y cámara) en quirófano, vista del monitor desenfocada, momento del procedimiento.
Color Palette: Ámbar (#f7a940) acento, metal quirúrgico realista, blanco de quirófano.
Composition: Torre de laparoscopia y manos centradas, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, real identifiable patient.
```

### 3. Apendicectomía (`public/images/services/apendicectomia.jpg`)
```text
Contexto clínico: Apendicectomía.
Fotografía clínica editorial de instrumental quirúrgico laparoscópico ordenado sobre charola estéril en quirófano, estilo catálogo médico premium.
Color Palette: Ámbar (#f7a940), metal quirúrgico realista, blanco de fondo.
Composition: Instrumental centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

### 4. Reparación de Hernias (`public/images/services/reparacion-de-hernias.jpg`)
```text
Contexto clínico: Reparación de Hernias.
Fotografía clínica editorial de manos enguantadas de un cirujano sosteniendo una malla quirúrgica junto a instrumental laparoscópico sobre una charola, momento de preparación previo al procedimiento.
Color Palette: Ámbar (#f7a940), metal quirúrgico realista, blanco de fondo.
Composition: Manos y malla centradas, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, real identifiable patient.
```

### 5. Cirugía de Pie Diabético (`public/images/services/cirugia-de-pie-diabetico.jpg`)
```text
Contexto clínico: Cirugía de Pie Diabético.
Fotografía clínica editorial de manos de un profesional de salud con guantes aplicando una curación limpia y organizada sobre un pie, instrumental de curación ordenado cerca, encuadre discreto y cuidadoso.
Color Palette: Ámbar (#f7a940) acento, tonos de piel naturales, blanco clínico.
Composition: Centrada, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 6. Endoscopia Digestiva Alta (`public/images/services/endoscopia-digestiva-alta.jpg`)
```text
Contexto clínico: Endoscopia Digestiva Alta.
Fotografía clínica editorial de un equipo de endoscopia moderno (monitor y cable de endoscopio) en sala clínica luminosa, sin paciente presente, estilo catálogo premium.
Color Palette: Ámbar (#f7a940) acento, metal/equipo realista, blanco clínico.
Composition: Equipo centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, exposed body.
```

### 7. Colonoscopia (`public/images/services/colonoscopia.jpg`)
```text
Contexto clínico: Colonoscopia.
Fotografía clínica editorial de un monitor de endoscopia con una vista esquemática no diagnóstica, junto a instrumental de colonoscopia ordenado, sala clínica luminosa.
Color Palette: Ámbar (#f7a940), metal/equipo realista, blanco clínico.
Composition: Equipo centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real diagnostic imagery, exposed body.
```

### 8. Cirugía de Reflujo (Funduplicatura) (`public/images/services/cirugia-de-reflujo-funduplicatura.jpg`)
```text
Contexto clínico: Cirugía de Reflujo Gastroesofágico (Funduplicatura).
Fotografía clínica editorial de manos de un cirujano operando instrumental laparoscópico en quirófano moderno, monitor desenfocado al fondo mostrando una vista esquemática.
Color Palette: Ámbar (#f7a940), metal quirúrgico realista, blanco de quirófano.
Composition: Manos e instrumental centrados, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, real identifiable patient.
```

### 9. Drenaje de Abscesos (`public/images/services/drenaje-de-abscesos.jpg`)
```text
Contexto clínico: Drenaje de Abscesos.
Fotografía clínica editorial de instrumental de drenaje y curación ordenado sobre charola estéril, ambiente clínico limpio y luminoso.
Color Palette: Ámbar (#f7a940), metal quirúrgico realista, blanco de fondo.
Composition: Instrumental centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 10. Resección de Quistes y Tumores de Tejidos Blandos (`public/images/services/reseccion-de-quistes-y-tumores-de-tejidos-blandos.jpg`)
```text
Contexto clínico: Resección de Quistes y Tumores de Tejidos Blandos.
Fotografía clínica editorial de instrumental quirúrgico menor (bisturí, pinzas, gasas estériles) ordenado sobre charola, estilo catálogo médico limpio.
Color Palette: Ámbar (#f7a940), metal quirúrgico realista, blanco de fondo.
Composition: Instrumental centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

### 11. Colocación de Catéter para Diálisis Peritoneal (`public/images/services/colocacion-de-cateter-para-dialisis-peritoneal.jpg`)
```text
Contexto clínico: Colocación de Catéter para Diálisis Peritoneal.
Fotografía clínica editorial de un catéter de diálisis peritoneal real junto a su empaque estéril sobre una superficie clínica limpia, estilo catálogo médico premium.
Color Palette: Ámbar (#f7a940), blanco clínico, materiales médicos realistas.
Composition: Catéter centrado, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

### 12. Cirugía Laparoscópica General (`public/images/services/cirugia-laparoscopica-general.jpg`)
```text
Contexto clínico: Cirugía Laparoscópica General.
Fotografía clínica editorial de una torre completa de laparoscopia (monitor, cámara, fuente de luz) en un quirófano moderno y luminoso, sin personal ni paciente presente.
Color Palette: Ámbar (#f7a940) acento, equipo realista, blanco de quirófano.
Composition: Torre de laparoscopia centrada, espacio negativo generoso.
Suffixes: high-fidelity clinical photography, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood.
```

---

## 🩻 SECCIÓN 3: SÍNTOMAS

### 1. Dolor Abdominal (`public/images/symptoms/dolor-abdominal.jpg`)
```text
Contexto clínico: Dolor Abdominal.
Fotografía editorial cálida de una persona adulta sentada sosteniendo su abdomen con ambas manos, gesto claro de malestar (ceño fruncido, postura encorvada), nunca neutro ni feliz.
Color Palette: Ámbar (#f7a940) en fondo/vestuario, tonos de piel naturales.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 2. Vómito (`public/images/symptoms/vomito.jpg`)
```text
Contexto clínico: Vómito.
Fotografía editorial discreta de una persona sentada en el borde de la cama sosteniendo un vaso de agua, mano en el abdomen, gesto de malestar genuino, encuadre que sugiere el síntoma sin mostrarlo literalmente.
Color Palette: Ámbar (#f7a940) acento, tonos de piel naturales.
Composition: Centrada, espacio negativo generoso.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, graphic detail, real identifiable patient.
```

### 3. Diarrea (`public/images/symptoms/diarrea.jpg`)
```text
Contexto clínico: Diarrea.
Fotografía editorial discreta de una persona de pie junto a la puerta de un baño luminoso, mano en el abdomen con gesto de malestar, encuadre que sugiere el síntoma a través del entorno.
Color Palette: Ámbar (#f7a940) acento, baño limpio de fondo.
Composition: Centrada, entorno de baño visible detrás, espacio negativo generoso.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, graphic detail.
```

### 4. Sangrado Digestivo o Rectal (`public/images/symptoms/sangrado-digestivo-o-rectal.jpg`)
```text
Contexto clínico: Sangrado Digestivo o Rectal.
Fotografía editorial discreta de una persona de pie en un baño luminoso, mirando con preocupación un pañuelo de papel que sostiene, sin mostrar sangre — sugiere el síntoma vía entorno y reacción, nunca el elemento gráfico literal.
Color Palette: Ámbar (#f7a940) acento, baño limpio de fondo.
Composition: Centrada, entorno de baño visible, espacio negativo generoso.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, blood, graphic detail.
```

### 5. Bulto o Masa Palpable (`public/images/symptoms/bulto-o-masa-palpable.jpg`)
```text
Contexto clínico: Bulto o Masa Palpable.
Fotografía editorial discreta de una persona tocándose con cuidado el abdomen con gesto de atención/preocupación leve, encuadre amplio sin primer plano gráfico.
Color Palette: Ámbar (#f7a940) acento, tonos de piel naturales.
Composition: Encuadre amplio y discreto, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, graphic detail, real identifiable patient.
```

### 6. Fiebre (`public/images/symptoms/fiebre.jpg`)
```text
Contexto clínico: Fiebre.
Fotografía editorial cálida de una mano sosteniendo un termómetro clínico moderno con una lectura elevada, encuadre discreto, sin mostrar el rostro.
Color Palette: Ámbar (#f7a940) en fondo, blanco cálido.
Composition: Mano y termómetro centrados, espacio negativo generoso.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 7. Distensión Abdominal (`public/images/symptoms/distension-abdominal.jpg`)
```text
Contexto clínico: Distensión Abdominal.
Fotografía editorial cálida de una persona sentada con ambas manos sobre un abdomen visiblemente incómodo, gesto de malestar genuino, vestuario holgado.
Color Palette: Ámbar (#f7a940) en vestuario, tonos de piel naturales.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 8. Ictericia (Piel y Ojos Amarillos) (`public/images/symptoms/ictericia.jpg`)
```text
Contexto clínico: Ictericia.
Render 3D anatómico de un torso en silueta translúcida mostrando el hígado y la vía biliar con un tono ámbar sutil indicando acumulación de bilirrubina — silueta corporal visible para contexto, representación educativa no gráfica.
Color Palette: Ámbar (#f7a940) acento, carbón (#2e2b2d), blanco de fondo.
Composition: Silueta de torso, hígado y vía biliar centrados, espacio negativo generoso.
Suffixes: realistic medical CGI, 8k, photorealistic textures, soft editorial grade --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 9. Pérdida de Peso Involuntaria (`public/images/symptoms/perdida-de-peso-involuntaria.jpg`)
```text
Contexto clínico: Pérdida de Peso Involuntaria.
Fotografía editorial cálida de una persona adulta mirando pensativa una báscula o su ropa holgada, expresión de preocupación leve, entorno doméstico luminoso.
Color Palette: Ámbar (#f7a940) acento, tonos de piel naturales.
Composition: Centrada, espacio negativo generoso, rostro no identificable.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, real identifiable patient.
```

### 10. Herida que No Cicatriza (Pie Diabético) (`public/images/symptoms/herida-que-no-cicatriza.jpg`)
```text
Contexto clínico: Herida que No Cicatriza.
Fotografía editorial discreta de manos de un profesional de salud revisando cuidadosamente un pie vendado, encuadre que sugiere atención médica sin mostrar la herida directamente.
Color Palette: Ámbar (#f7a940) acento, tonos de piel naturales, blanco clínico.
Composition: Centrada, encuadre discreto, espacio negativo generoso.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, graphic detail, blood.
```

### 11. Cambios en el Hábito Intestinal (`public/images/symptoms/cambios-en-el-habito-intestinal.jpg`)
```text
Contexto clínico: Cambios en el Hábito Intestinal.
Fotografía editorial discreta de una persona de pie junto a un baño luminoso con expresión pensativa/preocupada, sugiriendo el síntoma vía entorno sin mostrarlo literalmente.
Color Palette: Ámbar (#f7a940) acento, baño limpio de fondo.
Composition: Centrada, entorno de baño visible, espacio negativo generoso.
Suffixes: warm editorial photography, 8k, soft natural light --ar 16:10 --v 6.0
Negative Prompt: hologram, neon, text, watermark, graphic detail.
```
