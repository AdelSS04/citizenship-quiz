// One short lesson per theme, for the /theme/<id> pages. Written for this site from the official guide
// « Découvrir le Canada ». Text uses **double asterisks** for the words to remember.
import type { ThemeId } from './types';

export interface LessonPart {
  heading: string;
  text: string;
}

export interface Lesson {
  theme: ThemeId;
  /** One sentence under the page title (also the start of the meta description). */
  intro: string;
  parts: LessonPart[];
  /** Matching sections of the study sheet (/revision#id). */
  sheet: { id: string; label: string }[];
}

export const LESSONS: readonly Lesson[] = [
  {
    theme: 'droits',
    intro:
      "Les droits garantis par la Charte, les responsabilités du citoyen et le serment de citoyenneté : la base de l'examen.",
    parts: [
      {
        heading: "D'où viennent nos droits ?",
        text:
          "Les libertés des Canadiens s'appuient sur une longue tradition qui remonte à la **Grande Charte (Magna Carta, 1215)** et à l'**habeas corpus**, le droit de contester une détention illégale. En **1982**, la **Charte canadienne des droits et libertés** a été inscrite dans la Constitution.",
      },
      {
        heading: 'Les libertés fondamentales',
        text:
          "La Charte protège la **liberté de conscience et de religion**, la **liberté de pensée, de croyance, d'opinion et d'expression** (y compris la liberté de presse), la **liberté de réunion pacifique** et la **liberté d'association**. Elle garantit aussi la liberté de circulation, les droits des peuples autochtones, les droits liés aux langues officielles et le multiculturalisme. Les **hommes et les femmes sont égaux** devant la loi.",
      },
      {
        heading: 'Les responsabilités du citoyen',
        text:
          "Être citoyen, c'est aussi **respecter les lois**, **voter** aux élections, **faire partie d'un jury** lorsqu'on est appelé, prendre soin de soi et de sa famille, **aider les autres** dans sa collectivité et **protéger le patrimoine et l'environnement**. Le service militaire n'est pas obligatoire, mais servir dans les Forces armées canadiennes est une façon honorable de contribuer.",
      },
      {
        heading: 'Le serment',
        text:
          "Lors de la cérémonie, le nouveau citoyen jure fidélité au **roi Charles III**, chef d'État du Canada, et s'engage à respecter les lois et la Constitution, qui reconnaît les droits des Premières Nations, des Inuits et des Métis.",
      },
    ],
    sheet: [{ id: 'droits', label: 'Droits et responsabilités' }],
  },
  {
    theme: 'autochtones',
    intro: 'Premières Nations, Inuits et Métis, puis le français et l\'anglais : qui sont les peuples du Canada.',
    parts: [
      {
        heading: 'Trois peuples autochtones',
        text:
          "La Constitution reconnaît trois groupes de peuples autochtones : les **Premières Nations**, les **Inuits** et les **Métis**. Les Inuits, « le peuple » en inuktitut, vivent dans de petites communautés de l'**Arctique**. Les Métis, issus d'ancêtres autochtones et européens, vivent surtout dans les **Prairies** et parlent notamment le **michif**.",
      },
      {
        heading: 'Une histoire à connaître',
        text:
          "Pendant des générations, des enfants autochtones ont été envoyés dans des **pensionnats** pour être assimilés, loin de leur famille et de leur langue. En **2008**, le gouvernement du Canada a présenté des **excuses officielles** aux anciens élèves.",
      },
      {
        heading: 'Deux langues officielles',
        text:
          "Le **français** et l'**anglais** sont les deux langues officielles du Canada depuis la **Loi sur les langues officielles (1969)**. Le **Nouveau-Brunswick** est la seule province officiellement bilingue. Les **Acadiens**, descendants des colons français des Maritimes, ont été déportés lors du **Grand Dérangement (1755–1763)**.",
      },
    ],
    sheet: [{ id: 'autochtones', label: 'Peuples autochtones et langues' }],
  },
  {
    theme: 'histoire',
    intro: "Des premiers peuples à la Charte de 1982 : les dates et les personnages que l'examen demande le plus souvent.",
    parts: [
      {
        heading: 'Explorateurs et Nouvelle-France',
        text:
          "Les **Vikings** ont atteint Terre-Neuve vers l'an **1000** (L'Anse aux Meadows). **Jean Cabot** a cartographié la côte atlantique en **1497**, puis **Jacques Cartier** a exploré le Saint-Laurent à partir de **1534** ; le nom Canada vient du mot iroquoien **kanata**, « village ». **Samuel de Champlain** a fondé **Québec en 1608**.",
      },
      {
        heading: 'Du régime britannique à la Confédération',
        text:
          "En **1759**, les Britanniques battent les Français sur les **plaines d'Abraham**. L'**Acte de Québec (1774)** protège la langue française, la foi catholique et le droit civil. Après la Révolution américaine, les **loyalistes** s'installent au Canada. La **guerre de 1812** repousse l'invasion américaine. Le **1er juillet 1867**, la **Confédération** crée le **Dominion du Canada**, avec **sir John A. Macdonald** comme premier ministre.",
      },
      {
        heading: 'Un pays qui grandit',
        text:
          "Le **chemin de fer du Canadien Pacifique**, achevé en **1885**, relie le pays d'un océan à l'autre. Les Canadiens se distinguent à la **crête de Vimy (1917)** pendant la Première Guerre mondiale et sur la **plage Juno (1944)** pendant la Seconde. En **1982**, la Constitution est rapatriée avec la **Charte des droits et libertés**.",
      },
    ],
    sheet: [
      { id: 'histoire', label: 'Histoire' },
      { id: 'dates', label: 'Frise des dates' },
    ],
  },
  {
    theme: 'gouvernement',
    intro: 'Monarchie constitutionnelle, Parlement, élections et tribunaux : comment le Canada est gouverné.',
    parts: [
      {
        heading: 'Trois traits clés',
        text:
          "Le Canada est une **monarchie constitutionnelle**, une **démocratie parlementaire** et un **État fédéral**. Le **roi** est le chef d'État ; il est représenté par le **gouverneur général** au fédéral et par un **lieutenant-gouverneur** dans chaque province. Le **premier ministre** dirige le gouvernement.",
      },
      {
        heading: 'Le Parlement',
        text:
          "Le Parlement compte trois parties : le **souverain**, le **Sénat** et la **Chambre des communes**. Les **députés** sont élus ; les **sénateurs** sont nommés par le gouverneur général sur l'avis du premier ministre et siègent jusqu'à **75 ans**. Un projet de loi passe par trois lectures dans chaque chambre, puis reçoit la **sanction royale**.",
      },
      {
        heading: 'Voter',
        text:
          "Il faut être **citoyen canadien** et avoir **18 ans** pour voter. Le vote est **secret**. Les élections fédérales ont lieu à date fixe, le **troisième lundi d'octobre**, tous les **quatre ans**. Le parti qui fait élire le plus de députés forme le gouvernement ; le deuxième forme l'**opposition officielle**.",
      },
      {
        heading: 'Trois ordres de gouvernement et la justice',
        text:
          "Le **fédéral** s'occupe notamment de la défense, de la monnaie et des affaires étrangères ; les **provinces** de l'éducation, de la santé et des routes ; les **municipalités** des services locaux. Toute personne accusée est **présumée innocente** jusqu'à preuve du contraire. La **Cour suprême** est le plus haut tribunal du pays.",
      },
    ],
    sheet: [
      { id: 'gouvernement', label: 'Gouvernement' },
      { id: 'elections', label: 'Élections et justice' },
    ],
  },
  {
    theme: 'symboles',
    intro: 'Drapeau, hymne, devise, fêtes et sports : les symboles canadiens à reconnaître le jour de l\'examen.',
    parts: [
      {
        heading: 'Les grands symboles',
        text:
          "Le **drapeau rouge et blanc à feuille d'érable** a été adopté en **1965**. La devise du Canada, **A mari usque ad mare** (« D'un océan à l'autre »), figure sur les armoiries. **Ô Canada** est l'hymne national depuis **1980**. Le **castor** et la **feuille d'érable** sont des emblèmes reconnus partout.",
      },
      {
        heading: 'Les fêtes',
        text:
          "La **fête du Canada** se célèbre le **1er juillet**, jour de la Confédération. Le **jour du Souvenir**, le **11 novembre**, on porte le **coquelicot** en mémoire des soldats morts au combat. La **fête de Victoria** honore l'anniversaire du souverain, et le Québec célèbre la **fête nationale** le **24 juin**.",
      },
      {
        heading: 'Les sports',
        text:
          "Le **hockey** est le sport national d'hiver et la **crosse**, d'origine autochtone, le sport national d'été. L'**Ordre du Canada** récompense les citoyens exceptionnels, et la **Croix de Victoria** est la plus haute distinction militaire.",
      },
    ],
    sheet: [{ id: 'symboles', label: 'Symboles et fêtes' }],
  },
  {
    theme: 'regions',
    intro: "Dix provinces, trois territoires, cinq régions et une économie de services : la géographie pour l'examen.",
    parts: [
      {
        heading: 'Cinq régions',
        text:
          "Le Canada compte **10 provinces** et **3 territoires**, répartis en cinq régions : l'**Atlantique**, le **Canada central** (Ontario et Québec, où vit **plus de la moitié** de la population), les **Prairies**, la **côte Ouest** et le **Nord**. Le pays touche **trois océans** : l'Atlantique, le Pacifique et l'Arctique.",
      },
      {
        heading: 'La capitale',
        text:
          "**Ottawa**, en Ontario, a été choisie comme capitale par la **reine Victoria** en **1857**. Chaque province et territoire a sa propre capitale : la page des provinces les présente une à une.",
      },
      {
        heading: "L'économie",
        text:
          "La plupart des Canadiens travaillent dans les **industries de services**. Le pays exporte aussi des produits **manufacturés** et des **ressources naturelles** : forêts, mines, énergie, pêche et agriculture. Les **États-Unis** sont le premier partenaire commercial, dans le cadre de l'**ACEUM**. **Vancouver** est le port le plus grand et le plus achalandé du pays.",
      },
    ],
    sheet: [{ id: 'regions', label: 'Économie et régions' }],
  },
];

export function getLesson(theme: ThemeId): Lesson {
  const lesson = LESSONS.find((l) => l.theme === theme);
  if (!lesson) throw new Error(`No lesson for theme ${theme}`);
  return lesson;
}
