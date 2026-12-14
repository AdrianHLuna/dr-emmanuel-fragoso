import type { Symptom } from "@/types/schema";

export const symptoms: Symptom[] = [
  {
    id: "s-dolor-abdominal",
    slug: "dolor-abdominal",
    name: "Dolor Abdominal",
    colloquialNames: ["dolor de estómago", "dolor de panza"],
    description:
      "El dolor abdominal es uno de los motivos de consulta más frecuentes en cirugía general. Puede originarse en el estómago, la vesícula, el apéndice, el intestino o el sistema urinario, y su localización, intensidad y forma de inicio son claves para identificar su causa.",
    causes: ["Gastroenteritis", "Litiasis vesicular", "Apendicitis", "Reflujo gastroesofágico", "Estreñimiento"],
    alarmSigns: [
      "Dolor súbito, muy intenso y generalizado en todo el abdomen",
      "Dolor que se localiza y empeora progresivamente en un punto fijo",
      "Dolor acompañado de fiebre alta, vómito persistente o rigidez del abdomen",
      "Dolor abdominal tras un golpe o traumatismo",
    ],
    whyConsult:
      "Un dolor abdominal que persiste, empeora o se localiza en un punto específico puede ser el primer signo de una urgencia quirúrgica como apendicitis o colecistitis, por lo que conviene una valoración oportuna en vez de esperar a que ceda solo.",
    faqs: [
      { question: "¿Cuándo un dolor abdominal es urgencia?", answer: "Cuando es muy intenso, súbito, se acompaña de fiebre o vómito persistente, o se localiza cada vez más en un solo punto del abdomen." },
      { question: "¿Todo dolor abdominal requiere cirugía?", answer: "No, muchas causas se resuelven con tratamiento médico; una valoración permite distinguir cuáles sí requieren intervención quirúrgica." },
    ],
    relatedConditions: ["d-apendicitis", "d-litiasis-vesicular", "d-gastroenteritis", "d-reflujo", "d-ulceras-pepticas", "d-colecistitis-cronica", "d-enfermedad-diverticular"],
    lastReviewed: "2026-12-01",
    image: "/images/symptoms/dolor-abdominal.jpg",
    seo: { title: "Dolor Abdominal: Cuándo Preocuparse", description: "Dolor abdominal: posibles causas y señales de alarma que requieren valoración quirúrgica en Ciudad Valles, SLP.", keywords: ["dolor abdominal", "dolor de estómago", "dolor de panza"] },
  },
  {
    id: "s-vomito",
    slug: "vomito",
    name: "Vómito",
    description:
      "El vómito es la expulsión forzada del contenido del estómago a través de la boca. Puede acompañar desde una infección digestiva leve hasta un cuadro de obstrucción intestinal o apendicitis, por lo que su duración y los síntomas que lo acompañan importan tanto como el vómito en sí.",
    causes: ["Gastroenteritis", "Apendicitis", "Obstrucción intestinal", "Intolerancia alimentaria"],
    alarmSigns: [
      "Vómito con sangre o con aspecto de 'borra de café'",
      "Vómito persistente que impide retener líquidos por más de un día",
      "Vómito acompañado de dolor abdominal intenso o distensión marcada",
    ],
    whyConsult:
      "Un vómito que persiste, se acompaña de dolor abdominal importante o impide la hidratación adecuada requiere valoración médica para descartar una causa quirúrgica y prevenir la deshidratación.",
    faqs: [
      { question: "¿Cuándo el vómito ya requiere atención médica?", answer: "Cuando dura más de 24 horas, impide retener líquidos, contiene sangre o se acompaña de dolor abdominal intenso." },
      { question: "¿El vómito con dolor abdominal siempre es apendicitis?", answer: "No siempre, pero es una combinación que debe valorarse pronto para descartarla, junto con otras causas quirúrgicas." },
    ],
    relatedConditions: ["d-gastroenteritis", "d-apendicitis"],
    lastReviewed: "2026-12-01",
    image: "/images/symptoms/vomito.jpg",
    seo: { title: "Vómito Persistente: Causas y Alarmas", description: "Vómito: causas frecuentes y cuándo buscar atención médica en Ciudad Valles, SLP.", keywords: ["vómito", "náusea", "deshidratación"] },
  },
  {
    id: "s-diarrea",
    slug: "diarrea",
    name: "Diarrea",
    description:
      "La diarrea es el aumento en la frecuencia y el contenido líquido de las evacuaciones. La mayoría de los episodios son de origen infeccioso y se resuelven solos, pero una diarrea prolongada o con sangre requiere valoración para descartar otras causas intestinales.",
    causes: ["Gastroenteritis viral o bacteriana", "Intolerancia alimentaria", "Enfermedad diverticular"],
    alarmSigns: [
      "Diarrea con sangre",
      "Diarrea que dura más de una semana",
      "Diarrea con fiebre alta o signos de deshidratación severa",
    ],
    whyConsult:
      "Una diarrea persistente, con sangre o acompañada de fiebre puede señalar una infección más seria o un problema intestinal subyacente que requiere estudio.",
    faqs: [
      { question: "¿Cuándo la diarrea deja de ser algo pasajero?", answer: "Cuando dura más de una semana, se acompaña de sangre o fiebre, o provoca signos claros de deshidratación." },
      { question: "¿Qué puedo hacer mientras tanto para no deshidratarme?", answer: "Tomar líquidos con electrolitos en cantidades pequeñas y frecuentes ayuda a mantener la hidratación mientras se identifica la causa." },
    ],
    relatedConditions: ["d-gastroenteritis", "d-enfermedad-diverticular"],
    lastReviewed: "2026-12-01",
    image: "/images/symptoms/diarrea.jpg",
    seo: { title: "Diarrea Persistente: Cuándo Consultar", description: "Diarrea: causas comunes y señales de alarma en Ciudad Valles, SLP.", keywords: ["diarrea", "gastroenteritis", "deshidratación"] },
  },
  {
    id: "s-sangrado-digestivo",
    slug: "sangrado-digestivo-o-rectal",
    name: "Sangrado Digestivo o Rectal",
    colloquialNames: ["sangre en las heces"],
    description:
      "El sangrado digestivo o rectal es la presencia de sangre visible en el vómito o en las evacuaciones, o sangre oculta que se detecta por otros signos como cansancio y palidez. Siempre debe investigarse, ya que puede originarse en distintos puntos del tubo digestivo.",
    causes: ["Úlceras pépticas", "Hemorroides", "Enfermedad diverticular", "Fisuras anales"],
    alarmSigns: [
      "Sangrado abundante o continuo",
      "Heces negras y de olor muy fuerte (melena)",
      "Sangrado acompañado de mareo, palidez o debilidad importante",
    ],
    whyConsult:
      "Cualquier sangrado digestivo visible debe valorarse para identificar su origen exacto, ya que algunas causas (como una úlcera sangrante) pueden requerir tratamiento urgente.",
    faqs: [
      { question: "¿Un poco de sangre al evacuar siempre es grave?", answer: "No siempre — con frecuencia se debe a hemorroides o fisuras, pero debe confirmarse con una valoración y no asumirse sin revisión." },
      { question: "¿Qué estudios ayudan a encontrar el origen del sangrado?", answer: "Según el caso, la endoscopia alta o la colonoscopia permiten ubicar con precisión el sitio del sangrado." },
    ],
    relatedConditions: ["d-ulceras-pepticas", "d-enfermedad-diverticular"],
    lastReviewed: "2026-12-01",
    image: "/images/symptoms/sangrado-digestivo-o-rectal.jpg",
    seo: { title: "Sangrado Digestivo o Rectal", description: "Sangrado digestivo o rectal: posibles causas y cuándo es urgente en Ciudad Valles, SLP.", keywords: ["sangrado rectal", "sangrado digestivo", "úlcera péptica"] },
  },
  {
    id: "s-bulto-palpable",
    slug: "bulto-o-masa-palpable",
    name: "Bulto o Masa Palpable",
    colloquialNames: ["bolita", "bulto"],
    description:
      "Un bulto o masa palpable es cualquier abultamiento que se puede sentir bajo la piel, ya sea en el abdomen, la ingle o en otra parte del cuerpo. Puede corresponder a una hernia, un quiste, un lipoma u otro tipo de crecimiento, y su evaluación quirúrgica es la forma de precisar el diagnóstico.",
    causes: ["Hernia inguinal, umbilical o ventral", "Lipoma", "Quiste de tejidos blandos"],
    alarmSigns: [
      "Bulto que se vuelve doloroso, duro y no se puede reducir",
      "Bulto que crece rápidamente",
      "Bulto acompañado de fiebre o enrojecimiento de la piel",
    ],
    whyConsult:
      "Un bulto nuevo o que cambia de tamaño debe valorarse para determinar si corresponde a una hernia que requiere reparación o a otro tipo de crecimiento que debe estudiarse.",
    faqs: [
      { question: "¿Todo bulto en el abdomen es una hernia?", answer: "No necesariamente, pero es una de las causas más frecuentes, especialmente si aparece o aumenta al hacer esfuerzo o toser." },
      { question: "¿Debo preocuparme si el bulto no duele?", answer: "Aunque no duela, un bulto nuevo debe valorarse por un cirujano para determinar su origen y si requiere tratamiento." },
    ],
    relatedConditions: ["d-hernias", "d-tumores-tejidos-blandos"],
    lastReviewed: "2026-12-01",
    image: "/images/symptoms/bulto-o-masa-palpable.jpg",
    seo: { title: "Bulto o Masa Palpable: Qué Puede Ser", description: "Bulto palpable en abdomen o ingle: posibles causas, de hernia a tumores de tejidos blandos, en Ciudad Valles, SLP.", keywords: ["bulto abdominal", "masa palpable", "hernia"] },
  },
  {
    id: "s-fiebre",
    slug: "fiebre",
    name: "Fiebre",
    description:
      "La fiebre es la elevación de la temperatura corporal por encima de lo normal, generalmente como respuesta del cuerpo a una infección. Cuando se acompaña de dolor abdominal, puede ser una señal de que una infección quirúrgica (como apendicitis o diverticulitis) está en marcha.",
    causes: ["Infecciones en general", "Apendicitis", "Diverticulitis", "Infección de una herida"],
    alarmSigns: [
      "Fiebre alta sostenida junto con dolor abdominal",
      "Fiebre con confusión o decaimiento marcado",
      "Fiebre junto con una herida que se ve enrojecida o con secreción",
    ],
    whyConsult:
      "Fiebre acompañada de dolor abdominal localizado es una combinación que debe valorarse pronto, ya que puede indicar una infección quirúrgica que requiere tratamiento oportuno.",
    faqs: [
      { question: "¿Cuándo la fiebre con dolor abdominal es señal de alarma?", answer: "Cuando ambos se presentan juntos y el dolor se localiza cada vez más en un punto fijo, es importante descartar una causa quirúrgica como apendicitis." },
      { question: "¿La fiebre sola, sin dolor, ya es motivo de valoración quirúrgica?", answer: "Por sí sola suele deberse a otras causas, pero si se prolonga o se suma dolor abdominal, conviene una valoración médica completa." },
    ],
    relatedConditions: ["d-apendicitis", "d-enfermedad-diverticular", "d-gastroenteritis"],
    lastReviewed: "2026-12-01",
    image: "/images/symptoms/fiebre.jpg",
    seo: { title: "Fiebre con Dolor Abdominal", description: "Fiebre y dolor abdominal: cuándo puede ser una infección quirúrgica en Ciudad Valles, SLP.", keywords: ["fiebre", "infección abdominal", "apendicitis"] },
  },
  {
    id: "s-distension-abdominal",
    slug: "distension-abdominal",
    name: "Distensión Abdominal",
    colloquialNames: ["abdomen inflamado", "panza hinchada"],
    description:
      "La distensión abdominal es la sensación de hinchazón o el aumento visible del tamaño del abdomen, por acumulación de gas, líquido o por alteración del tránsito intestinal. Cuando es persistente o se acompaña de dolor, conviene descartar causas que requieren manejo quirúrgico.",
    causes: ["Estreñimiento", "Gastroenteritis", "Enfermedad diverticular", "Obstrucción intestinal"],
    alarmSigns: [
      "Distensión que no mejora y se acompaña de dolor intenso",
      "Distensión con incapacidad para evacuar o expulsar gases",
      "Distensión con vómito persistente",
    ],
    whyConsult:
      "Una distensión abdominal marcada que no cede, especialmente si se acompaña de dolor o incapacidad para evacuar, puede indicar una obstrucción intestinal que requiere valoración quirúrgica.",
    faqs: [
      { question: "¿La distensión por gases es lo mismo que por obstrucción?", answer: "No, la distensión simple por gases suele ser pasajera, mientras que la obstrucción se acompaña de dolor progresivo e incapacidad para evacuar, y requiere atención médica." },
      { question: "¿Qué hábitos ayudan a reducir la distensión frecuente?", answer: "Comer despacio, evitar bebidas gasificadas y mantener un buen hábito intestinal ayudan a reducir episodios frecuentes de distensión." },
    ],
    relatedConditions: ["d-estrenimiento-cronico", "d-enfermedad-diverticular", "d-gastroenteritis", "d-apendicitis"],
    lastReviewed: "2026-12-01",
    image: "/images/symptoms/distension-abdominal.jpg",
    seo: { title: "Distensión Abdominal: Posibles Causas", description: "Distensión abdominal: cuándo es pasajera y cuándo requiere valoración quirúrgica en Ciudad Valles, SLP.", keywords: ["distensión abdominal", "abdomen inflamado", "obstrucción intestinal"] },
  },
  {
    id: "s-ictericia",
    slug: "ictericia",
    name: "Ictericia (Piel y Ojos Amarillos)",
    description:
      "La ictericia es la coloración amarillenta de la piel y la parte blanca de los ojos, causada por la acumulación de bilirrubina en el cuerpo. En cirugía general, suele relacionarse con una obstrucción de la vía biliar, frecuentemente por cálculos.",
    causes: ["Obstrucción de la vía biliar por cálculos", "Enfermedad del hígado", "Colecistitis complicada"],
    alarmSigns: [
      "Ictericia acompañada de dolor abdominal y fiebre",
      "Ictericia con orina muy oscura y evacuaciones muy claras",
      "Ictericia de aparición reciente y progresiva",
    ],
    whyConsult:
      "La ictericia de inicio reciente, sobre todo si se acompaña de dolor abdominal o fiebre, requiere valoración pronta para identificar y resolver la obstrucción de la vía biliar.",
    faqs: [
      { question: "¿La ictericia siempre significa un problema del hígado?", answer: "No siempre — en cirugía general, una causa muy frecuente es la obstrucción de la vía biliar por cálculos, no una enfermedad hepática primaria." },
      { question: "¿Qué tan rápido debo buscar atención si noto ictericia?", answer: "Debe valorarse en los días siguientes a su aparición, y de inmediato si se acompaña de dolor o fiebre." },
    ],
    relatedConditions: ["d-litiasis-vesicular", "d-colecistitis-cronica"],
    lastReviewed: "2026-12-01",
    image: "/images/symptoms/ictericia.jpg",
    seo: { title: "Ictericia: Piel y Ojos Amarillos", description: "Ictericia: causas relacionadas con la vía biliar y cuándo requiere atención quirúrgica, Ciudad Valles, SLP.", keywords: ["ictericia", "vía biliar", "cálculos biliares"] },
  },
  {
    id: "s-perdida-peso-involuntaria",
    slug: "perdida-de-peso-involuntaria",
    name: "Pérdida de Peso Involuntaria",
    description:
      "La pérdida de peso involuntaria es la disminución de peso corporal sin cambios intencionados en la dieta o la actividad física. Puede relacionarse con múltiples enfermedades crónicas, incluyendo etapas avanzadas de enfermedad renal, y siempre amerita investigación médica.",
    causes: ["Enfermedad renal crónica avanzada", "Enfermedades digestivas crónicas", "Otras enfermedades sistémicas"],
    alarmSigns: [
      "Pérdida de más del 5% del peso corporal en pocos meses sin causa clara",
      "Pérdida de peso junto con cansancio extremo o pérdida de apetito sostenida",
    ],
    whyConsult:
      "Una pérdida de peso que no se explica por cambios en la dieta o el ejercicio debe investigarse, ya que puede ser la primera manifestación visible de una enfermedad crónica subyacente.",
    faqs: [
      { question: "¿Cuánta pérdida de peso ya es relevante?", answer: "En general, perder más del 5% del peso corporal en menos de 6 meses sin intentarlo es un dato que amerita evaluación médica." },
      { question: "¿Qué estudios se piden para investigarla?", answer: "Según el contexto clínico, pueden solicitarse estudios de función renal, digestivos u otros dirigidos a encontrar la causa de fondo." },
    ],
    relatedConditions: ["d-enfermedad-renal-cronica"],
    lastReviewed: "2026-12-01",
    image: "/images/symptoms/perdida-de-peso-involuntaria.jpg",
    seo: { title: "Pérdida de Peso Involuntaria", description: "Pérdida de peso sin causa aparente: posibles causas y cuándo investigarla, Ciudad Valles, SLP.", keywords: ["pérdida de peso involuntaria", "enfermedad renal crónica", "cansancio"] },
  },
  {
    id: "s-herida-no-cicatriza",
    slug: "herida-que-no-cicatriza",
    name: "Herida que No Cicatriza",
    colloquialNames: ["herida que no sana"],
    description:
      "Una herida que no cicatriza es aquella que permanece abierta o no mejora después de varias semanas, lo cual es especialmente frecuente en los pies de personas con diabetes debido a la mala circulación y la pérdida de sensibilidad que esta enfermedad provoca.",
    causes: ["Pie diabético", "Mala circulación sanguínea", "Infección local no tratada"],
    alarmSigns: [
      "Herida con mal olor o secreción",
      "Enrojecimiento que se extiende alrededor de la herida",
      "Herida acompañada de fiebre",
      "Cambio de color de la piel alrededor de la lesión",
    ],
    whyConsult:
      "Una herida que no cicatriza, sobre todo en los pies de una persona con diabetes, debe valorarse pronto para evitar que progrese a una infección profunda que ponga en riesgo la extremidad.",
    faqs: [
      { question: "¿Por qué las heridas no cicatrizan en personas con diabetes?", answer: "Porque la diabetes mal controlada afecta la circulación sanguínea y los nervios de los pies, dificultando que el cuerpo repare la herida con normalidad." },
      { question: "¿Qué debo hacer si noto una herida así en mi pie?", answer: "Buscar valoración quirúrgica pronto, sin esperar a que mejore sola, especialmente si hay diabetes de por medio." },
    ],
    relatedConditions: ["d-pie-diabetico"],
    lastReviewed: "2026-12-01",
    image: "/images/symptoms/herida-que-no-cicatriza.jpg",
    seo: { title: "Herida que No Cicatriza (Pie Diabético)", description: "Heridas que no sanan en pie diabético: señales de alarma y atención oportuna, Ciudad Valles, SLP.", keywords: ["herida que no cicatriza", "pie diabético", "úlcera diabética"] },
  },
  {
    id: "s-cambios-habito-intestinal",
    slug: "cambios-en-el-habito-intestinal",
    name: "Cambios en el Hábito Intestinal",
    colloquialNames: ["estreñimiento o diarrea persistente"],
    description:
      "Los cambios en el hábito intestinal se refieren a una modificación sostenida en la frecuencia, consistencia o facilidad para evacuar, ya sea hacia el estreñimiento o la diarrea, respecto a lo que era habitual para la persona.",
    causes: ["Estreñimiento crónico", "Enfermedad diverticular", "Cambios en la dieta o actividad física"],
    alarmSigns: [
      "Cambio sostenido del hábito intestinal por más de unas semanas sin explicación",
      "Cambio acompañado de sangrado o pérdida de peso",
      "Alternancia marcada entre estreñimiento y diarrea",
    ],
    whyConsult:
      "Un cambio persistente en el hábito intestinal, especialmente si se acompaña de sangrado o pérdida de peso, debe investigarse para descartar una causa estructural en el intestino.",
    faqs: [
      { question: "¿Cuándo un cambio en el hábito intestinal es solo pasajero?", answer: "Cuando se relaciona con un cambio reciente de dieta, viaje o estrés y se resuelve en pocos días; si persiste por semanas, conviene una valoración." },
      { question: "¿Qué estudio ayuda a investigar un cambio sostenido?", answer: "La colonoscopia suele ser el estudio más útil para examinar el colon directamente cuando el cambio de hábito intestinal persiste." },
    ],
    relatedConditions: ["d-estrenimiento-cronico", "d-enfermedad-diverticular"],
    lastReviewed: "2026-12-01",
    image: "/images/symptoms/cambios-en-el-habito-intestinal.jpg",
    seo: { title: "Cambios en el Hábito Intestinal", description: "Cambios sostenidos en el hábito intestinal: cuándo conviene investigarlos, Ciudad Valles, SLP.", keywords: ["hábito intestinal", "estreñimiento", "diarrea"] },
  },
];
