// Steps of an adult citizenship application, for the /suivi-demande checklist. Delays change: the page sends
// people to IRCC's own processing-time tool rather than quoting a number.

export interface ApplicationStep {
  id: string;
  title: string;
  text: string;
  /** Page of this site that helps with the step. */
  link?: { to: string; label: string };
}

export const APPLICATION_STEPS: readonly ApplicationStep[] = [
  {
    id: 'eligible',
    title: 'Vérifier son admissibilité',
    text: "1 095 jours de présence effective en cinq ans, déclarations de revenus pour trois de ces années, preuve de langue entre 18 et 54 ans.",
    link: { to: '/calculateur-residence', label: 'Calculer mes jours' },
  },
  {
    id: 'sent',
    title: 'Demande envoyée',
    text: "Demande remplie et payée, en ligne ou par la poste. Gardez la confirmation d'envoi.",
  },
  {
    id: 'aor',
    title: 'Accusé de réception',
    text: "IRCC confirme que le dossier est complet et vous donne un numéro de demande. Les délais de traitement se comptent à partir d'ici.",
  },
  {
    id: 'invite',
    title: "Invitation à l'examen",
    text: "Vous recevez la date et le format de l'examen (en ligne pour la plupart des demandeurs). Révisez dès maintenant : le préavis peut être court.",
    link: { to: '/theme/droits', label: 'Réviser par thème' },
  },
  {
    id: 'test',
    title: "Examen passé",
    text: '20 questions, 15 bonnes réponses pour réussir. Une entrevue avec un agent peut être demandée.',
    link: { to: '/examens', label: 'Faire un examen blanc' },
  },
  {
    id: 'decision',
    title: 'Décision',
    text: "IRCC approuve la demande une fois les vérifications terminées. C'est l'étape dont la durée varie le plus.",
  },
  {
    id: 'ceremony-invite',
    title: 'Invitation à la cérémonie',
    text: 'Date et lieu de la cérémonie, en personne ou en ligne. Surveillez aussi vos courriels indésirables.',
  },
  {
    id: 'oath',
    title: 'Serment et certificat',
    text: 'Vous prêtez le serment de citoyenneté et recevez votre certificat : vous êtes citoyen canadien.',
  },
];

export const PROCESSING_TIMES_URL =
  'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/demande/verifier-delais-traitement.html';
export const STATUS_URL =
  'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/demande/verifier-etat.html';
export const OFFICIAL_CALCULATOR_URL = 'https://eservices.cic.gc.ca/rescalc/resCalcStartNew.do?lang=fr';
export const ELIGIBILITY_URL =
  'https://www.canada.ca/fr/immigration-refugies-citoyennete/services/citoyennete-canadienne/adulte-mineur/qui.html';
