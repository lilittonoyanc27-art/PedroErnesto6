export interface FootballChallenge {
  id: string;
  character: 'Pedro' | 'Ernesto';
  situation: string;
  question: string;
  translation: string;
  options: { text: string; correct: boolean; value: string }[];
  explanation: string;
}

export const FOOTBALL_DATA: FootballChallenge[] = [
  {
    id: "f1",
    character: "Pedro",
    situation: "El Campo",
    question: "Messi juega al fútbol ___ placer.",
    translation: "Մեսսին ֆուտբոլ է խաղում հաճույքի համար:",
    options: [
      { text: "por", value: "por", correct: true },
      { text: "para", value: "para", correct: false }
    ],
    explanation: "Por-ը օգտագործվում է պատճառի կամ մոտիվի համար (հաճույքի համար):",
  },
  {
    id: "f2",
    character: "Ernesto",
    situation: "El Entrenamiento",
    question: "Entrenamos mucho ___ ganar la copa.",
    translation: "Մենք շատ ենք մարզվում գավաթը հաղթելու համար:",
    options: [
      { text: "por", value: "por", correct: false },
      { text: "para", value: "para", correct: true }
    ],
    explanation: "Para-ն օգտագործվում է նպատակը (purpose) նշելու համար:",
  },
  {
    id: "f3",
    character: "Pedro",
    situation: "La Prensa",
    question: "Hablo con los periodistas ___ teléfono.",
    translation: "Ես խոսում եմ լրագրողների հետ հեռախոսով:",
    options: [
      { text: "por", value: "por", correct: true },
      { text: "para", value: "para", correct: false }
    ],
    explanation: "Por-ը օգտագործվում է հաղորդակցության միջոցի (means) համար:",
  },
  {
    id: "f4",
    character: "Ernesto",
    situation: "El Viaje",
    question: "Mañana salimos ___ Madrid.",
    translation: "Վաղը մենք մեկնում ենք Մադրիդ (ուղղություն):",
    options: [
      { text: "por", value: "por", correct: false },
      { text: "para", value: "para", correct: true }
    ],
    explanation: "Para-ն օգտագործվում է ուղղության կամ վերջնակետի (destination) համար:",
  },
  {
    id: "f5",
    character: "Pedro",
    situation: "El Cambio",
    question: "Cambié mi camiseta ___ la de Messi.",
    translation: "Ես փոխեցի իմ մարզաշապիկը Մեսսիի մարզաշապիկի հետ (փոխանակում):",
    options: [
      { text: "por", value: "por", correct: true },
      { text: "para", value: "para", correct: false }
    ],
    explanation: "Por-ը օգտագործվում է փոխանակման (exchange) համար:",
  },
  {
    id: "f6",
    character: "Ernesto",
    situation: "El Regalo",
    question: "Estas botas son ___ el capitán.",
    translation: "Այս կոշիկները ավագի համար են:",
    options: [
      { text: "por", value: "por", correct: false },
      { text: "para", value: "para", correct: true }
    ],
    explanation: "Para-ն օգտագործվում է շահառուի (recipient) համար:",
  },
  {
    id: "f7",
    character: "Pedro",
    situation: "La Causa",
    question: "No jugué ___ una lesión.",
    translation: "Ես չխաղացի վնասվածքի պատճառով:",
    options: [
      { text: "por", value: "por", correct: true },
      { text: "para", value: "para", correct: false }
    ],
    explanation: "Por-ը օգտագործվում է պատճառի (reason/cause) համար:",
  },
  {
    id: "f8",
    character: "Ernesto",
    situation: "La Fecha",
    question: "La final es ___ el domingo.",
    translation: "Եզրափակիչը կիրակի օրվա համար է (վերջնաժամկետ):",
    options: [
      { text: "por", value: "por", correct: false },
      { text: "para", value: "para", correct: true }
    ],
    explanation: "Para-ն օգտագործվում է վերջնաժամկետի (deadline) համար:",
  },
  {
    id: "f9",
    character: "Pedro",
    situation: "La Opinión",
    question: "___ mí, el fútbol es el mejor deporte.",
    translation: "Ըստ իս (իմ կարծիքով), ֆուտբոլը լավագույն սպորտն է:",
    options: [
      { text: "Por", value: "por", correct: false },
      { text: "Para", value: "para", correct: true }
    ],
    explanation: "Para-ն օգտագործվում է կարծիք հայտնելու համար (opinion):",
  },
  {
    id: "f10",
    character: "Ernesto",
    situation: "La Gratitud",
    question: "Gracias ___ apoyarnos siempre.",
    translation: "Շնորհակալություն մեզ միշտ աջակցելու համար:",
    options: [
      { text: "por", value: "por", correct: true },
      { text: "para", value: "para", correct: false }
    ],
    explanation: "Gracias por-ը միշտ օգտագործվում է շնորհակալություն հայտնելու համար:",
  },
  {
    id: "f11",
    character: "Pedro",
    situation: "El Destino",
    question: "Corro ___ el balón.",
    translation: "Ես վազում եմ գնդակի հետևից (վերցնելու համար):",
    options: [
      { text: "por", value: "por", correct: true },
      { text: "para", value: "para", correct: false }
    ],
    explanation: "Ir por / Correr por՝ ինչ-որ բան ձեռք բերելու/բերելու գնալ:",
  },
  {
    id: "f12",
    character: "Ernesto",
    situation: "El Empleo",
    question: "Ernesto trabaja ___ el club.",
    translation: "Էռնեստոն աշխատում է ակումբի համար (գործատու):",
    options: [
      { text: "por", value: "por", correct: false },
      { text: "para", value: "para", correct: true }
    ],
    explanation: "Para-ն օգտագործվում է ում համար աշխատելը նշելու համար (employment):",
  },
  {
    id: "f13",
    character: "Pedro",
    situation: "El Tiempo",
    question: "Estuve en el gimnasio ___ tres horas.",
    translation: "Ես մարզասրահում էի երեք ժամ (տևողություն):",
    options: [
      { text: "por", value: "por", correct: true },
      { text: "para", value: "para", correct: false }
    ],
    explanation: "Por-ը օգտագործվում է տևողության (duration) համար:",
  },
  {
    id: "f14",
    character: "Ernesto",
    situation: "La Comparación",
    question: "___ ser tan joven, juega muy bien.",
    translation: "Այդքան երիտասարդ լինելու համեմատ, նա շատ լավ է խաղում:",
    options: [
      { text: "Por", value: "por", correct: false },
      { text: "Para", value: "para", correct: true }
    ],
    explanation: "Para-ն օգտագործվում է համեմատության համար (comparison):",
  },
  {
    id: "f15",
    character: "Pedro",
    situation: "La Sustitución",
    question: "Juego ___ mi compañero lesionado.",
    translation: "Ես խաղում եմ իմ վնասված ընկերոջ փոխարեն:",
    options: [
      { text: "por", value: "por", correct: true },
      { text: "para", value: "para", correct: false }
    ],
    explanation: "Por-ը օգտագործվում է 'փոխարեն' (substitution) իմաստով:",
  }
];

