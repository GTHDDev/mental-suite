import type { TestConfig, TestQuestion } from "../types/clinical";

const BECK_OPTIONS = [
  { label: "0 - Nada en absoluto", value: 0 },
  { label: "1 - Levemente", value: 1 },
  { label: "2 - Moderadamente", value: 2 },
  { label: "3 - Severamente", value: 3 },
];

function buildScoreOptions(max: number): { label: string; value: number }[] {
  return Array.from({ length: max + 1 }, (_, index) => ({
    label: `${index} puntos`,
    value: index,
  }));
}

export const ASSIST_SUBSTANCES = [
  { id: "a", name: "Tabaco" },
  { id: "b", name: "Alcohol" },
  { id: "c", name: "Cannabis" },
  { id: "d", name: "Cocaína" },
  { id: "e", name: "Anfetaminas" },
  { id: "f", name: "Inhalantes" },
  { id: "g", name: "Sedantes / Hipnóticos" },
  { id: "h", name: "Alucinógenos" },
  { id: "i", name: "Opiáceos" },
  { id: "j", name: "Otras sustancias" },
] as const;

export const ASSIST_QUESTIONS: TestQuestion[] = [
  {
    id: "q1",
    text: "Q1. ¿Ha consumido esta sustancia alguna vez en su vida?",
    options: [
      { label: "No", value: 0 },
      { label: "Sí", value: 1 },
    ],
  },
  {
    id: "q2",
    text: "Q2. En los últimos 3 meses, ¿con qué frecuencia la ha consumido?",
    options: [
      { label: "Nunca", value: 0 },
      { label: "1 o 2 veces", value: 2 },
      { label: "Mensualmente", value: 3 },
      { label: "Semanalmente", value: 4 },
      { label: "Diaria o casi diaria", value: 6 },
    ],
  },
  {
    id: "q3",
    text: "Q3. ¿Con qué frecuencia tuvo deseos intensos de consumir?",
    options: [
      { label: "Nunca", value: 0 },
      { label: "1 o 2 veces", value: 3 },
      { label: "Mensualmente", value: 4 },
      { label: "Semanalmente", value: 5 },
      { label: "Diaria o casi diaria", value: 6 },
    ],
  },
  {
    id: "q4",
    text: "Q4. ¿Con qué frecuencia su consumo le causó problemas de salud, sociales o legales?",
    options: [
      { label: "Nunca", value: 0 },
      { label: "1 o 2 veces", value: 4 },
      { label: "Mensualmente", value: 5 },
      { label: "Semanalmente", value: 6 },
      { label: "Diaria o casi diaria", value: 7 },
    ],
  },
  {
    id: "q5",
    text: "Q5. ¿Con qué frecuencia dejó de cumplir obligaciones por consumir?",
    options: [
      { label: "Nunca", value: 0 },
      { label: "1 o 2 veces", value: 5 },
      { label: "Mensualmente", value: 6 },
      { label: "Semanalmente", value: 7 },
      { label: "Diaria o casi diaria", value: 8 },
    ],
  },
  {
    id: "q6",
    text: "Q6. ¿Algún familiar o amigo mostró preocupación por su consumo?",
    options: [
      { label: "No, nunca", value: 0 },
      { label: "Sí, pero no en últimos 3 meses", value: 3 },
      { label: "Sí, en los últimos 3 meses", value: 6 },
    ],
  },
  {
    id: "q7",
    text: "Q7. ¿Intentó reducir o dejar de consumir y no pudo?",
    options: [
      { label: "No, nunca", value: 0 },
      { label: "Sí, pero no en últimos 3 meses", value: 3 },
      { label: "Sí, en los últimos 3 meses", value: 6 },
    ],
  },
  {
    id: "q8",
    text: "Q8. ¿Ha usado drogas inyectadas (riesgo inyectado)?",
    options: [
      { label: "No, nunca", value: 0 },
      { label: "Sí, pero no en últimos 3 meses", value: 3 },
      { label: "Sí, en los últimos 3 meses", value: 6 },
    ],
  },
];

export const ASSIST_TEST: TestConfig = {
  id: "assist",
  title: "ASSIST v3.1",
  description: "Tamizaje de consumo de sustancias (10 sustancias, Q1 a Q8).",
  questions: [],
  scoring: [
    {
      min: 0,
      max: 3,
      label: "Bajo",
      color: "#10b981",
      recommendation: "Educación preventiva y seguimiento regular.",
    },
    {
      min: 4,
      max: 26,
      label: "Moderado",
      color: "#f59e0b",
      recommendation: "Intervención breve motivacional y reevaluación clínica.",
    },
    {
      min: 27,
      max: 100,
      label: "Alto",
      color: "#ef4444",
      recommendation: "Derivación prioritaria a tratamiento especializado.",
    },
  ],
};

export const AUDIT_TEST: TestConfig = {
  id: "audit",
  title: "AUDIT",
  description: "Test de identificación de trastornos por consumo de alcohol.",
  questions: [
    {
      id: "au1",
      text: "1. ¿Con qué frecuencia consume bebidas alcohólicas?",
      options: [
        { label: "Nunca", value: 0 },
        { label: "Mensual o menos", value: 1 },
        { label: "2-4 veces al mes", value: 2 },
        { label: "2-3 veces por semana", value: 3 },
        { label: "4 o más veces por semana", value: 4 },
      ],
    },
    {
      id: "au2",
      text: "2. ¿Cuántas bebidas toma en un día típico de consumo?",
      options: [
        { label: "1-2", value: 0 },
        { label: "3-4", value: 1 },
        { label: "5-6", value: 2 },
        { label: "7-9", value: 3 },
        { label: "10 o más", value: 4 },
      ],
    },
    {
      id: "au3",
      text: "3. ¿Con qué frecuencia toma 6 o más bebidas en una sola ocasión?",
      options: [
        { label: "Nunca", value: 0 },
        { label: "Menos de una vez al mes", value: 1 },
        { label: "Mensualmente", value: 2 },
        { label: "Semanalmente", value: 3 },
        { label: "A diario o casi diario", value: 4 },
      ],
    },
    {
      id: "au4",
      text: "4. ¿Con qué frecuencia no pudo parar de beber una vez empezó?",
      options: [
        { label: "Nunca", value: 0 },
        { label: "Menos de una vez al mes", value: 1 },
        { label: "Mensualmente", value: 2 },
        { label: "Semanalmente", value: 3 },
        { label: "A diario o casi diario", value: 4 },
      ],
    },
    {
      id: "au5",
      text: "5. ¿Con qué frecuencia no hizo lo que se esperaba de usted por beber?",
      options: [
        { label: "Nunca", value: 0 },
        { label: "Menos de una vez al mes", value: 1 },
        { label: "Mensualmente", value: 2 },
        { label: "Semanalmente", value: 3 },
        { label: "A diario o casi diario", value: 4 },
      ],
    },
    {
      id: "au6",
      text: "6. ¿Con qué frecuencia necesitó beber en ayunas para recuperarse?",
      options: [
        { label: "Nunca", value: 0 },
        { label: "Menos de una vez al mes", value: 1 },
        { label: "Mensualmente", value: 2 },
        { label: "Semanalmente", value: 3 },
        { label: "A diario o casi diario", value: 4 },
      ],
    },
    {
      id: "au7",
      text: "7. ¿Con qué frecuencia tuvo remordimiento o culpa tras beber?",
      options: [
        { label: "Nunca", value: 0 },
        { label: "Menos de una vez al mes", value: 1 },
        { label: "Mensualmente", value: 2 },
        { label: "Semanalmente", value: 3 },
        { label: "A diario o casi diario", value: 4 },
      ],
    },
    {
      id: "au8",
      text: "8. ¿Con qué frecuencia olvidó lo ocurrido la noche anterior por beber?",
      options: [
        { label: "Nunca", value: 0 },
        { label: "Menos de una vez al mes", value: 1 },
        { label: "Mensualmente", value: 2 },
        { label: "Semanalmente", value: 3 },
        { label: "A diario o casi diario", value: 4 },
      ],
    },
    {
      id: "au9",
      text: "9. ¿Usted u otra persona resultó herido por su consumo?",
      options: [
        { label: "No", value: 0 },
        { label: "Sí, pero no en el último año", value: 2 },
        { label: "Sí, en el último año", value: 4 },
      ],
    },
    {
      id: "au10",
      text: "10. ¿Alguien le sugirió reducir su consumo?",
      options: [
        { label: "No", value: 0 },
        { label: "Sí, pero no en el último año", value: 2 },
        { label: "Sí, en el último año", value: 4 },
      ],
    },
  ],
  scoring: [
    {
      min: 0,
      max: 7,
      label: "Bajo",
      color: "#10b981",
      recommendation: "Riesgo bajo; reforzar hábitos saludables.",
    },
    {
      min: 8,
      max: 15,
      label: "Moderado",
      color: "#f59e0b",
      recommendation: "Intervención breve y monitoreo.",
    },
    {
      min: 16,
      max: 40,
      label: "Alto",
      color: "#ef4444",
      recommendation: "Evaluación especializada y plan terapéutico.",
    },
  ],
};

const BDI_ITEMS = [
  "Tristeza",
  "Pesimismo",
  "Sensación de fracaso",
  "Pérdida de placer",
  "Sentimientos de culpa",
  "Sentimientos de castigo",
  "Disconformidad con uno mismo",
  "Autocrítica",
  "Pensamientos o deseos suicidas",
  "Llanto",
  "Agitación",
  "Pérdida de interés",
  "Indecisión",
  "Desvalorización",
  "Pérdida de energía",
  "Cambios en patrón de sueño",
  "Irritabilidad",
  "Cambios en apetito",
  "Dificultad de concentración",
  "Cansancio o fatiga",
  "Pérdida de interés sexual",
];

export const BDI2_TEST: TestConfig = {
  id: "bdi2",
  title: "BDI-2 (Beck Depresión)",
  description: "Inventario de Depresión de Beck - 21 ítems.",
  questions: BDI_ITEMS.map((item, index) => ({
    id: `b${index + 1}`,
    text: `${index + 1}. ${item}`,
    redFlag: index === 8,
    options: BECK_OPTIONS,
  })),
  scoring: [
    {
      min: 0,
      max: 13,
      label: "Bajo",
      color: "#10b981",
      recommendation: "Depresión mínima; control evolutivo habitual.",
    },
    {
      min: 14,
      max: 19,
      label: "Moderado",
      color: "#f59e0b",
      recommendation: "Sintomatología leve; considerar intervención clínica.",
    },
    {
      min: 20,
      max: 63,
      label: "Alto",
      color: "#ef4444",
      recommendation: "Sintomatología relevante; evaluación psiquiátrica sugerida.",
    },
  ],
};

const BAI_ITEMS = [
  "Hormigueo o adormecimiento",
  "Sensación de calor",
  "Temblor en piernas",
  "Incapacidad para relajarse",
  "Miedo a que ocurra lo peor",
  "Mareo o aturdimiento",
  "Palpitaciones",
  "Inestabilidad",
  "Sensación de terror",
  "Nerviosismo",
  "Sensación de bloqueo",
  "Temblor en manos",
  "Inquietud",
  "Miedo a perder el control",
  "Dificultad para respirar",
  "Miedo a morir",
  "Sobresaltos",
  "Molestias digestivas",
  "Desvanecimiento o palidez",
  "Rubor facial",
  "Sudoración",
];

export const BAI_TEST: TestConfig = {
  id: "bai",
  title: "BAI (Beck Ansiedad)",
  description: "Inventario de Ansiedad de Beck - 21 ítems.",
  questions: BAI_ITEMS.map((item, index) => ({
    id: `ba${index + 1}`,
    text: `${index + 1}. ${item}`,
    options: BECK_OPTIONS,
  })),
  scoring: [
    {
      min: 0,
      max: 7,
      label: "Bajo",
      color: "#10b981",
      recommendation: "Ansiedad mínima.",
    },
    {
      min: 8,
      max: 15,
      label: "Moderado",
      color: "#f59e0b",
      recommendation: "Ansiedad leve; seguimiento clínico.",
    },
    {
      min: 16,
      max: 63,
      label: "Alto",
      color: "#ef4444",
      recommendation: "Ansiedad moderada/severa; intervención recomendada.",
    },
  ],
};

export const MMSE_TEST: TestConfig = {
  id: "mmse",
  title: "MMSE (Mini-Mental)",
  description: "Examen cognitivo breve por secciones (30 puntos).",
  questions: [
    {
      id: "mmse-orientacion",
      text: "Orientación (temporal + espacial, máximo 10 puntos).",
      options: buildScoreOptions(10),
    },
    {
      id: "mmse-fijacion",
      text: "Fijación (registro de 3 palabras, máximo 3 puntos).",
      options: buildScoreOptions(3),
    },
    {
      id: "mmse-calculo",
      text: "Cálculo / atención (máximo 5 puntos).",
      options: buildScoreOptions(5),
    },
    {
      id: "mmse-recuerdo",
      text: "Recuerdo diferido (máximo 3 puntos).",
      options: buildScoreOptions(3),
    },
    {
      id: "mmse-lenguaje",
      text: "Lenguaje y praxis (máximo 9 puntos).",
      options: buildScoreOptions(9),
    },
  ],
  scoring: [
    {
      min: 27,
      max: 30,
      label: "Bajo",
      color: "#10b981",
      recommendation: "Rendimiento cognitivo esperado.",
    },
    {
      min: 24,
      max: 26,
      label: "Moderado",
      color: "#f59e0b",
      recommendation: "Sugerente de deterioro leve; reevaluar.",
    },
    {
      min: 0,
      max: 23,
      label: "Alto",
      color: "#ef4444",
      recommendation: "Probable deterioro cognitivo; ampliar evaluación.",
    },
  ],
};

export const ALL_TESTS: TestConfig[] = [
  ASSIST_TEST,
  AUDIT_TEST,
  BDI2_TEST,
  BAI_TEST,
  MMSE_TEST,
];
