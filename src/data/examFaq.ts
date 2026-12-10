import { EXAM_MINUTES, EXAM_PASS, EXAM_SIZE } from '../lib/pool';

/** Short answers about the citizenship test and this site, shown on the quiz page and marked up as FAQPage. */
export interface FaqItem {
  question: string;
  answer: string;
}

export const OFFICIAL_TEST_URL =
  'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/citoyennete-canadienne/devenir-citoyen-canadien/examen-citoyennete.html';

export const EXAM_FAQ: readonly FaqItem[] = [
  {
    question: "Qu'est-ce que l'examen de citoyenneté canadienne ?",
    answer: `C'est un test de connaissances sur le Canada que passent les demandeurs de citoyenneté âgés de 18 à 54 ans. Il compte ${EXAM_SIZE} questions à choix multiples ou vrai ou faux, en français ou en anglais, sur les droits et responsabilités, l'histoire, la géographie, le gouvernement et les symboles du Canada.`,
  },
  {
    question: "Combien faut-il de bonnes réponses pour réussir l'examen ?",
    answer: `Il faut au moins ${EXAM_PASS} bonnes réponses sur ${EXAM_SIZE}, soit 75 %. Vous disposez de ${EXAM_MINUTES} minutes pour répondre à toutes les questions.`,
  },
  {
    question: "Comment se préparer à l'examen de citoyenneté ?",
    answer:
      "Lisez le guide officiel « Découvrir le Canada », sur lequel portent toutes les questions, puis entraînez-vous : répondez aux questions par thème, revoyez celles que vous avez ratées et faites des examens blancs chronométrés jusqu'à dépasser 75 % sans hésiter.",
  },
  {
    question: 'Combien de questions compte ce quiz ?',
    answer:
      'Le quiz compte {count} questions classées en six thèmes, chacune avec l\u2019explication de la bonne réponse. Le mode examen blanc tire 20 questions au hasard et vous laisse 30 minutes, comme le vrai test.',
  },
  {
    question: 'Ce quiz est-il gratuit et faut-il créer un compte ?',
    answer:
      "Oui, il est gratuit et sans compte. Votre progression (questions réussies, ratées, favoris, historique) est enregistrée dans votre navigateur seulement : rien n'est envoyé ailleurs.",
  },
  {
    question: "D'où viennent les questions ?",
    answer:
      "Elles reprennent la vidéo « 500 Questions Citoyenneté Canadienne 2026 », complétée et vérifiée avec le guide officiel Découvrir le Canada. Le projet est open source : une erreur peut être signalée sur GitHub.",
  },
];

/** Fills `{count}` with the number of questions. */
export function faqWithCount(count: number): FaqItem[] {
  return EXAM_FAQ.map((f) => ({ ...f, answer: f.answer.replace('{count}', String(count)) }));
}
