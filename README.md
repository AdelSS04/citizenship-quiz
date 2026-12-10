# Citoyenneté canadienne · 619 questions

Application web de pratique pour l'examen de citoyenneté canadienne : 619 questions à choix multiples (les 500 de la vidéo « 500 Questions Citoyenneté Canadienne 2026 », plus 119 questions complémentaires, nº 501–619, tirées du guide *Découvrir le Canada* et de l'actualité), avec explications, suivi de progression, révision des erreurs, favoris et examen blanc chronométré (20 questions, 30 min, 15/20 pour réussir).

En ligne : <https://citizenship.adellajil.com>

## Pages

| Adresse | Contenu |
| --- | --- |
| `/` | Le quiz : modes, filtres, examen blanc, progression par thème, historique, liste des questions. `/?q=42` ouvre la question 42. |
| `/revision` | La fiche de révision : tous les faits à retenir, recherche, mode « Cacher les réponses ». |
| `/chronologie` | Le Canada dans le temps : époques, croissance du pays, personnages, provinces. |

Chaque nº dans les deux guides est un lien vers la question dans le quiz.

## Développement

Il faut Node.js 22 ou plus récent.

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # tests (données, progression, filtres, rendu)
npm run build      # vérification des types puis build dans dist/
```

## Structure

```
src/
  data/
    questions/<thème>.json   les questions, un fichier par thème
    revision.ts              la fiche de révision (sections, faits, tableaux)
    eras.ts, people.ts, dates.ts, provinces.ts, holidays.ts
    types.ts, themes.ts
  lib/        logique sans React : progression (localStorage), filtres, recherche
  hooks/      état partagé de la progression, déroulement d'une série
  components/ layout (navigation), quiz, stats, revision, timeline, common
  pages/      QuizPage, RevisionPage, TimelinePage
```

La progression est enregistrée dans le navigateur (localStorage), par numéro de question. La progression de l'ancienne version est reprise automatiquement à la première visite.

## Ajouter ou corriger une question

Les questions sont dans `src/data/questions/<thème>.json`, une par ligne :

```json
{"id": 620, "question": "…", "options": ["…", "…", "…", "…"], "answer": 0, "explanation": "…"}
```

- `answer` est l'index (0 à 3) de la bonne réponse dans `options`.
- Une nouvelle question prend le numéro libre suivant. Ne renumérotez jamais une question existante : la progression des utilisateurs et les liens des guides en dépendent.
- `npm test` vérifie les numéros (1 à N, sans trou), les quatre choix distincts et que chaque nº cité dans les guides existe.

Indiquez la source, idéalement le guide officiel [Découvrir le Canada](https://www.canada.ca/fr/immigration-refugies-citoyennete/organisation/publications-guides/decouvrir-canada.html).

## Déploiement

Netlify construit le site à chaque push sur `main` (`netlify.toml` : `npm run build`, dossier `dist`). Les anciennes adresses `revision.html` et `chronologie.html` redirigent vers les nouvelles pages.

## Licence

Code sous licence [MIT](LICENSE).
