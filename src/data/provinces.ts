// Provinces and territories, east to west then the North.
import type { Province } from './types';

export const PROVINCES: Province[] = [
  {
    "name": "Terre-Neuve-et-Labrador",
    "capital": "St. John's",
    "kind": "province",
    "joined": 1949,
    "region": "Atlantique",
    "color": "e5",
    "keyFacts": "Plus ancienne colonie, son propre fuseau horaire, entrée en 1949",
    "summary": "Plus ancienne colonie de l'Empire britannique (1610), dernière province entrée. Son propre fuseau horaire. Pêche, pétrole en mer et hydroélectricité au Labrador."
  },
  {
    "name": "Île-du-Prince-Édouard",
    "capital": "Charlottetown",
    "kind": "province",
    "joined": 1873,
    "region": "Atlantique",
    "regionNote": "Maritimes",
    "color": "e3",
    "keyFacts": "Plus petite province, berceau de la Confédération, pont de la Confédération, pommes de terre",
    "summary": "Plus petite province, berceau de la Confédération (conférence de Charlottetown, 1864). Reliée au Nouveau-Brunswick par le pont de la Confédération. Plages, terre rouge et pommes de terre."
  },
  {
    "name": "Nouvelle-Écosse",
    "capital": "Halifax",
    "kind": "province",
    "joined": 1867,
    "region": "Atlantique",
    "regionNote": "Maritimes",
    "color": "e4",
    "keyFacts": "Première assemblée élue (1758), premier gouvernement responsable ; Tattoo militaire à Halifax",
    "summary": "Première assemblée élue (1758) et premier gouvernement responsable (1847–1848). Pêche, foresterie, agriculture et mines. Halifax est un grand port de la côte Est."
  },
  {
    "name": "Nouveau-Brunswick",
    "capital": "Fredericton",
    "kind": "province",
    "joined": 1867,
    "region": "Atlantique",
    "regionNote": "Maritimes",
    "color": "e1",
    "keyFacts": "Fondé par les loyalistes, seule province officiellement bilingue (un tiers en français) ; Moncton, centre acadien ; fleuve Saint-Jean",
    "summary": "Fondé par les loyalistes de l'Empire-Uni. Seule province officiellement bilingue, avec une forte communauté acadienne. Forêts, pêche et agriculture."
  },
  {
    "name": "Québec",
    "capital": "Québec",
    "kind": "province",
    "joined": 1867,
    "region": "Canada central",
    "color": "e2",
    "keyFacts": "Montréal, 2e ville du Canada ; fleuve Saint-Laurent ; le plus de bilingues",
    "summary": "Majorité francophone, le plus de Canadiens bilingues. Ancienne Nouvelle-France, le long du Saint-Laurent. Montréal est la 2e ville du pays. Révolution tranquille dans les années 1960 ; les Québécois reconnus comme nation en 2006."
  },
  {
    "name": "Ontario",
    "capital": "Toronto",
    "kind": "province",
    "joined": 1867,
    "region": "Canada central",
    "color": "e3",
    "keyFacts": "Fondé par les loyalistes ; Toronto, plus grande ville et centre financier ; vignobles du Niagara",
    "summary": "Plus d'un tiers des Canadiens y vivent. Fondé par les loyalistes. Toronto est la plus grande ville et le centre financier du pays ; Ottawa, la capitale nationale, y est aussi. Cœur manufacturier, bordé par les Grands Lacs."
  },
  {
    "name": "Manitoba",
    "capital": "Winnipeg",
    "kind": "province",
    "joined": 1870,
    "region": "Prairies",
    "color": "e6",
    "keyFacts": "Plus grande population autochtone (selon le guide), premier vote des femmes ; Saint-Boniface, culture ukrainienne (14 %)",
    "summary": "Entré grâce à Louis Riel, « père du Manitoba ». Premier à donner le vote aux femmes (1916). Plus grande population autochtone selon le guide, forte communauté francophone et culture ukrainienne. Agriculture et mines."
  },
  {
    "name": "Saskatchewan",
    "capital": "Regina",
    "kind": "province",
    "joined": 1905,
    "region": "Prairies",
    "color": "e6",
    "keyFacts": "« Grenier du monde », « province du blé » ; uranium et potasse ; Saskatoon, ville minière ; école de la GRC à Regina",
    "summary": "« Grenier du monde » et « province du blé ». Aussi riche en potasse et en pétrole."
  },
  {
    "name": "Alberta",
    "capital": "Edmonton",
    "kind": "province",
    "joined": 1905,
    "region": "Prairies",
    "color": "e2",
    "keyFacts": "Plus grand producteur de pétrole et de gaz ; nommée d'après la princesse Louise Caroline Alberta ; 5 parcs nationaux (Banff) ; dinosaures des badlands",
    "summary": "Plus grand producteur de pétrole et de gaz, depuis la découverte de 1947. Élevage et agriculture. Calgary est sa plus grande ville."
  },
  {
    "name": "Colombie-Britannique",
    "capital": "Victoria",
    "kind": "province",
    "joined": 1871,
    "region": "Côte Ouest",
    "color": "e4",
    "keyFacts": "Côte Ouest, produits forestiers ; environ 600 parcs provinciaux ; Okanagan ; chinois et pendjabi ; flotte du Pacifique à Victoria",
    "summary": "Seule province de la côte Ouest, bordée par le Pacifique. Capitale Victoria, sur l'île de Vancouver ; Vancouver est le grand port vers l'Asie. Connue pour ses produits forestiers."
  },
  {
    "name": "Yukon",
    "capital": "Whitehorse",
    "kind": "territoire",
    "joined": 1898,
    "region": "Nord",
    "color": "e1",
    "keyFacts": "Ruée vers l'or du Klondike, mines, −63 °C, mont Logan",
    "summary": "Créé lors de la ruée vers l'or du Klondike (années 1890). Les mines font vivre l'économie. Record de froid du Canada (−63 °C) et mont Logan, le plus haut sommet du pays."
  },
  {
    "name": "Territoires du Nord-Ouest",
    "capital": "Yellowknife",
    "kind": "territoire",
    "joined": 1870,
    "region": "Nord",
    "color": "e5",
    "keyFacts": "« Capitale du diamant de l'Amérique du Nord » ; environ la moitié de la population est autochtone",
    "summary": "Yellowknife est la « capitale du diamant de l'Amérique du Nord ». Mines de diamants ; le fleuve Mackenzie, le plus long du Canada, le traverse."
  },
  {
    "name": "Nunavut",
    "capital": "Iqaluit",
    "kind": "territoire",
    "joined": 1999,
    "region": "Nord",
    "color": "e4",
    "keyFacts": "Créé en 1999, « notre terre », environ 85 % d'Inuits, inuktitut ; Iqaluit = ancienne Frobisher Bay ; gouvernement par consensus",
    "summary": "« Notre terre » en inuktitut. Iqaluit s'appelait Frobisher Bay ; les 19 députés gouvernent par consensus, sans partis. Créé à partir de l'est des Territoires du Nord-Ouest. Environ 85 % d'Inuits ; l'inuktitut est langue officielle et première langue dans les écoles. Capitale sur l'île de Baffin."
  }
];
