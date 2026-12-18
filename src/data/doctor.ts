import type { DoctorProfile } from "@/types/schema";

export const doctor: DoctorProfile = {
  name: "Pedro Emmanuel Fragoso Barrios",
  title: "Dr.",
  specialty: "Cirugía General",
  specialistTitle: "Cirujano General",
  subspecialty: "Trasplante Renal",
  cedula: "6483443",
  cedulaInstitucion: "UASLP",
  cedulaEspecialidad: "10324528",
  cedulaEspecialidadInstitucion: "UNAM",
  // Sin folio COFEPRIS confirmado todavía — formatCredentials() debe mostrar
  // "cofepris:En trámite" en vez de omitirlo (AGENTS.md, regla absoluta).
  cofepris: undefined,
  phone: "+524811118310",
  whatsapp: "+524811118310",
  address:
    "Sanatorio Metropolitano, área de especialidades, Calle Juárez #800, entre Manuel José Othón y Bocanegra, Colonia Obrera",
  city: "Ciudad Valles",
  state: "San Luis Potosí",
  country: "México",
  googleMapsUrl:
    "https://www.google.com/maps?q=" +
    encodeURIComponent("Sanatorio Metropolitano, Calle Juárez 800, Colonia Obrera, Ciudad Valles, San Luis Potosí"),
  consultationPrice: 800,
  paymentMethods: ["Efectivo", "Transferencia", "Tarjeta de crédito", "Tarjeta de débito", "Pagos móviles NFC"],
  // Dato real específico sobre seguros (no la palabra vacía "Seguros" de otros
  // intakes) — se muestra con presencia propia en Precio/Pago, no se omite.
  insurances: ["Pagos por tabulador", "Pago directo", "Reembolso"],
  schedule: "Lunes a sábado de 11:00 a 14:00 hrs y de 17:00 a 21:00 hrs.",
  openingHours: ["Mo,Tu,We,Th,Fr,Sa 11:00-14:00", "Mo,Tu,We,Th,Fr,Sa 17:00-21:00"],
  acceptingNewPatients: true,
  photo: "/images/hero.jpg",
  aboutPhoto: "/images/aboutme.jpg",
  bio:
    "El Dr. Pedro Emmanuel Fragoso Barrios es Cirujano General con alta especialidad en Trasplante Renal, con consulta en el Sanatorio Metropolitano de Ciudad Valles, San Luis Potosí. A lo largo de más de 10 años de práctica clínica ha atendido a más de 10,000 pacientes y realizado más de 1,000 procedimientos y cirugías, combinando la cirugía general de mínima invasión (colecistectomía y apendicectomía laparoscópicas, reparación de hernias) con el manejo quirúrgico especializado de la enfermedad renal crónica, incluyendo el trasplante renal — un área que requiere formación específica más allá de la cirugía general convencional. Es miembro certificado por el Consejo Mexicano de Cirugía General y cuenta con formación avanzada en laparoscopia, egresado de la Universidad Autónoma de San Luis Potosí con especialidad en la Universidad Nacional Autónoma de México.",
  philosophy:
    "Cada cirugía tiene una indicación precisa y una técnica correcta; mi labor es explicar con claridad el diagnóstico, las opciones reales de tratamiento y lo que implica cada procedimiento, para que el paciente decida con información completa, no con incertidumbre.",
  experience: [
    {
      year: "+10 años",
      title: "Trayectoria en Cirugía General y Trasplante Renal",
      description:
        "Más de una década de práctica quirúrgica continua en Ciudad Valles, San Luis Potosí, con más de 10,000 pacientes atendidos y más de 1,000 procedimientos y cirugías realizadas.",
    },
  ],
  stats: [
    { label: "Años de experiencia", value: "+10" },
    { label: "Pacientes atendidos", value: "+10,000" },
    { label: "Cirugías realizadas", value: "+1,000" },
  ],
  certifications: [
    { name: "Certificación vigente", institution: "Consejo Mexicano de Cirugía General" },
    { name: "Formación en Laparoscopia Avanzada", institution: "Laparoscopia Avanzada" },
  ],
  education: [
    { degree: "Médico Cirujano", institution: "Universidad Autónoma de San Luis Potosí (UASLP)" },
    { degree: "Especialidad en Cirugía General", institution: "Universidad Nacional Autónoma de México (UNAM)" },
  ],
  sameAs: [],
  ga4Id: undefined,
};
