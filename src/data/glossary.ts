// Words met while preparing the test and following an application, written for this site. The official meaning is
// on canada.ca; check it there before relying on a term for an application.

export type GlossaryCategory = 'statut' | 'demande' | 'test' | 'ceremonie' | 'notions';

export const GLOSSARY_CATEGORIES: readonly { id: GlossaryCategory; label: string }[] = [
  { id: 'statut', label: 'Statut et admissibilité' },
  { id: 'demande', label: 'La demande' },
  { id: 'test', label: "L'examen" },
  { id: 'ceremonie', label: 'La cérémonie' },
  { id: 'notions', label: "Notions de l'examen" },
];

export interface GlossaryTerm {
  term: string;
  /** English equivalent, as written in IRCC letters. */
  en: string;
  category: GlossaryCategory;
  definition: string;
  /** Page of this site that goes further. */
  link?: string;
}

export const GLOSSARY: readonly GlossaryTerm[] = [
  { term: 'Résident permanent (RP)', en: 'Permanent resident (PR)', category: 'statut', definition: 'Personne autorisée à vivre et à travailler au Canada de façon permanente, sans être citoyenne. Il faut ce statut pour demander la citoyenneté.' },
  { term: 'Présence effective', en: 'Physical presence', category: 'statut', definition: 'Nombre de jours réellement passés au Canada. Il en faut au moins 1 095 dans les cinq ans qui précèdent la demande.', link: '/calculateur-residence' },
  { term: 'Règle des 1 095 jours', en: '1,095-day rule', category: 'statut', definition: 'Exigence de trois ans de présence effective (1 095 jours) au cours des cinq années qui précèdent la date de la demande.', link: '/calculateur-residence' },
  { term: 'Crédit pour le temps avant la RP', en: 'Pre-PR credit', category: 'statut', definition: "Chaque jour passé au Canada comme résident temporaire ou personne protégée avant la résidence permanente compte pour une demi-journée, jusqu'à 365 jours.", link: '/calculateur-residence' },
  { term: 'Résident temporaire', en: 'Temporary resident', category: 'statut', definition: 'Visiteur, étudiant ou travailleur autorisé à séjourner au Canada pour une durée limitée.' },
  { term: 'Personne protégée', en: 'Protected person', category: 'statut', definition: "Personne à qui le Canada a accordé l'asile ou la protection de réfugié." },
  { term: 'Déclarations de revenus', en: 'Tax filing', category: 'statut', definition: "Il faut avoir produit ses déclarations de revenus pour au moins trois années comprises dans la période de cinq ans, si la loi l'exigeait." },
  { term: 'Exigence linguistique', en: 'Language requirement', category: 'statut', definition: "Les demandeurs de 18 à 54 ans doivent prouver une connaissance suffisante du français ou de l'anglais (niveau 4 des NCLC)." },
  { term: 'NCLC', en: 'Canadian Language Benchmarks (CLB)', category: 'statut', definition: "Niveaux de compétence linguistique canadiens. Le niveau 4 à l'oral est exigé pour la citoyenneté." },
  { term: 'Double citoyenneté', en: 'Dual citizenship', category: 'statut', definition: "Le Canada permet d'être citoyen de plus d'un pays. L'autre pays peut avoir ses propres règles." },
  { term: 'Interdiction', en: 'Prohibition', category: 'statut', definition: "Situation, souvent liée à une infraction criminelle, qui empêche d'obtenir la citoyenneté pendant un certain temps." },
  { term: 'IRCC', en: 'IRCC', category: 'demande', definition: 'Immigration, Réfugiés et Citoyenneté Canada, le ministère fédéral qui traite les demandes de citoyenneté.' },
  { term: 'Accusé de réception (AR)', en: 'Acknowledgement of receipt (AOR)', category: 'demande', definition: "Message d'IRCC qui confirme que la demande est complète et en traitement. Les délais se comptent souvent à partir de cette date.", link: '/suivi-demande' },
  { term: 'Numéro de demande', en: 'Application number', category: 'demande', definition: "Identifiant du dossier, indiqué dans l'accusé de réception. Il sert à suivre la demande en ligne." },
  { term: 'Identificateur unique de client (IUC)', en: 'Unique client identifier (UCI)', category: 'demande', definition: "Numéro qui vous identifie auprès d'IRCC, inscrit sur la carte de résident permanent." },
  { term: 'Délai de traitement', en: 'Processing time', category: 'demande', definition: "Temps qu'IRCC met à traiter la plupart des demandes. Il est publié et mis à jour sur canada.ca." },
  { term: 'Demande de renseignements', en: 'Request for information', category: 'demande', definition: "Lettre d'IRCC qui demande des documents ou des précisions, avec une date limite de réponse." },
  { term: 'Questionnaire sur la résidence', en: 'Residence questionnaire', category: 'demande', definition: "Formulaire qu'un agent peut exiger pour vérifier la présence effective au Canada." },
  { term: 'Examen pour la citoyenneté', en: 'Citizenship test', category: 'test', definition: 'Questionnaire de 20 questions sur les droits, les responsabilités et le Canada, pour les demandeurs de 18 à 54 ans. Il faut 15 bonnes réponses.', link: '/examens' },
  { term: 'Découvrir le Canada', en: 'Discover Canada', category: 'test', definition: "Guide d'étude officiel sur lequel portent les questions de l'examen." },
  { term: 'Note de passage', en: 'Pass mark', category: 'test', definition: '15 bonnes réponses sur 20, soit 75 %.', link: '/examens' },
  { term: 'Entrevue', en: 'Interview', category: 'test', definition: "Rencontre avec un agent, parfois demandée pour vérifier les documents, la langue ou la résidence." },
  { term: 'Cérémonie de citoyenneté', en: 'Citizenship ceremony', category: 'ceremonie', definition: 'Dernière étape : le demandeur prête le serment et devient citoyen. Elle peut avoir lieu en personne ou en ligne.' },
  { term: 'Serment de citoyenneté', en: 'Oath of citizenship', category: 'ceremonie', definition: "Promesse de fidélité au roi Charles III et de respecter les lois du Canada, prononcée pendant la cérémonie.", link: '/theme/droits' },
  { term: 'Certificat de citoyenneté', en: 'Citizenship certificate', category: 'ceremonie', definition: 'Document qui prouve la citoyenneté canadienne. Il permet ensuite de demander un passeport.' },
  { term: 'Juge de la citoyenneté', en: 'Citizenship judge', category: 'ceremonie', definition: 'Personne qui préside la cérémonie et fait prêter le serment.' },
  { term: 'Monarchie constitutionnelle', en: 'Constitutional monarchy', category: 'notions', definition: "Régime où le souverain est chef d'État, mais où le pouvoir s'exerce selon la Constitution, par des élus.", link: '/theme/gouvernement' },
  { term: 'Démocratie parlementaire', en: 'Parliamentary democracy', category: 'notions', definition: 'Les citoyens élisent des députés qui votent les lois et demandent des comptes au gouvernement.', link: '/theme/gouvernement' },
  { term: 'Fédéralisme', en: 'Federalism', category: 'notions', definition: 'Partage des pouvoirs entre le gouvernement fédéral et les provinces.', link: '/theme/gouvernement' },
  { term: 'Gouvernement responsable', en: 'Responsible government', category: 'notions', definition: "Les ministres doivent avoir la confiance de la majorité des élus. La Nouvelle-Écosse l'a obtenu la première, en 1847–1848.", link: '/theme/histoire' },
  { term: 'Sanction royale', en: 'Royal assent', category: 'notions', definition: "Dernière étape d'un projet de loi : l'approbation donnée au nom du souverain.", link: '/theme/gouvernement' },
  { term: 'Circonscription', en: 'Electoral district (riding)', category: 'notions', definition: 'Territoire qui élit un député à la Chambre des communes.', link: '/theme/gouvernement' },
  { term: 'Confédération', en: 'Confederation', category: 'notions', definition: "Union de l'Ontario, du Québec, de la Nouvelle-Écosse et du Nouveau-Brunswick le 1er juillet 1867, qui forme le Dominion du Canada.", link: '/chronologie' },
  { term: "Présomption d'innocence", en: 'Presumption of innocence', category: 'notions', definition: "Toute personne accusée est innocente jusqu'à preuve du contraire.", link: '/theme/gouvernement' },
  { term: 'Habeas corpus', en: 'Habeas corpus', category: 'notions', definition: "Droit de contester la légalité d'une détention, hérité de la tradition britannique.", link: '/theme/droits' },
  { term: 'Charte canadienne des droits et libertés', en: 'Canadian Charter of Rights and Freedoms', category: 'notions', definition: "Partie de la Constitution adoptée en 1982 qui garantit les libertés fondamentales et l'égalité.", link: '/theme/droits' },
];
