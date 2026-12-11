# Citoyenneté canadienne · 619 questions

Application web de pratique pour l'examen de citoyenneté canadienne : 619 questions à choix multiples (les 500 de la vidéo « 500 Questions Citoyenneté Canadienne 2026 », plus 119 questions complémentaires, nº 501–619, tirées du guide *Découvrir le Canada* et de l'actualité), avec explications, suivi de progression, révision des erreurs, favoris et examen blanc chronométré (20 questions, 30 min, 15/20 pour réussir).

En ligne : <https://citizenship.adellajil.com>

## Pages

| Adresse | Contenu |
| --- | --- |
| `/` | Le quiz : modes, filtres, examen blanc, progression par thème, historique, liste des questions. `/?q=42` ouvre la question 42. |
| `/revision` | La fiche de révision : tous les faits à retenir, recherche, mode « Cacher les réponses ». |
| `/chronologie` | Le Canada dans le temps : époques, croissance du pays, personnages, provinces. |
| `/questions` | Toutes les questions avec la réponse et l'explication. |
| `/themes`, `/theme/<thème>` | Un cours court par thème, une série de 20 questions et la liste des questions du thème. |
| `/examens`, `/examen/<n>` | Examens blancs numérotés de 20 questions en 30 minutes (`src/data/exams.ts`), meilleur score par examen. |
| `/provinces`, `/province/<nom>` | Une fiche par province et territoire, avec les questions qui la citent. |
| `/outils` | Calculatrice des 1 095 jours (`/calculateur-residence`), suivi de la demande (`/suivi-demande`), glossaire (`/glossaire`). |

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
  pages/      une page par adresse (QuizPage, ThemePage, ExamPage, CalculatorPage…)
netlify/functions/report.mts   POST /api/report : un signalement devient une fiche GitHub (logique dans src/lib/reportHandler.ts)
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

GitHub Actions (`.github/workflows/ci.yml`) teste et construit chaque push, puis déploie sur Netlify avec la CLI : `main` en production, chaque pull request en aperçu (`pr-<numéro>--<site>.netlify.app`). Netlify ne construit plus depuis Git. Le secret `NETLIFY_AUTH_TOKEN` et les variables `NETLIFY_SITE_ID` et `VITE_CF_BEACON_TOKEN` du dépôt sont écrits par Terraform dans `argocd-bootstrap` (`iac/netlify`, `iac/cloudflare`) : ne les modifiez pas à la main. `netlify.toml` garde les redirections et les en-têtes. Les anciennes adresses `revision.html` et `chronologie.html` redirigent vers les nouvelles pages.

Mesure d'audience : Cloudflare Web Analytics, sans témoin. Le site est créé par Terraform dans le dépôt `argocd-bootstrap` (`iac/cloudflare/definitions/prd_web_analytics.yaml`), qui donne le jeton public en sortie (`cloudflare_web_analytics_site_tokens`). Terraform l'écrit dans la variable `VITE_CF_BEACON_TOKEN` de ce dépôt ; la construction de production ajoute alors le script à chaque page et la mention dans le pied de page. Sans cette variable, aucun script n'est chargé.

Signalements : sous chaque réponse, « Signaler un problème » envoie le nº de la question, un motif et un commentaire à `POST /api/report` (fonction Netlify). Après une vérification Cloudflare Turnstile, la fonction ouvre une fiche GitHub avec l'étiquette `signalement`, ou ajoute un commentaire à la fiche déjà ouverte pour cette question. Rien d'autre n'est envoyé : ni nom, ni courriel, ni adresse IP. Terraform (`argocd-bootstrap`) crée le widget Turnstile, écrit sa clé publique dans la variable `VITE_TURNSTILE_SITE_KEY` de ce dépôt, et les variables d'environnement Netlify `TURNSTILE_SECRET_KEY` et `GITHUB_ISSUES_TOKEN` (jeton GitHub limité aux fiches de ce dépôt). Sans clé publique (développement local, aperçus), le bouton ouvre le formulaire de fiche GitHub prérempli.

## Licence

Code sous licence [MIT](LICENSE).
