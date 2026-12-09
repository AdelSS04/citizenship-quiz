# Citoyenneté canadienne · 619 questions

Application web de pratique pour l'examen de citoyenneté canadienne : 619 questions à choix multiples : les 500 de la vidéo « 500 Questions Citoyenneté Canadienne 2026 », plus 119 questions complémentaires (nº 501–619) tirées du guide *Découvrir le Canada* et de l'actualité (premier ministre, gouverneure générale, circonscriptions), avec explications, suivi de progression, révision des erreurs, favoris et examen blanc chronométré (20 questions, 30 min, 15/20 pour réussir).

- `index.html` : l'application (HTML/CSS/JavaScript, sans dépendance ni étape de build)
- `questions.json` : les questions (`q`), choix (`o`), index de la bonne réponse (`a`) et explication (`e`)
- `revision.html` : la fiche de révision (tous les faits à retenir sur une page)

La progression est enregistrée dans le navigateur (localStorage).

## Lancer en local

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Déploiement

Site statique : déployé sur Netlify depuis la branche `main` (aucune commande de build, dossier de publication = racine).

## Contribuer

Le projet est open source. Une réponse fausse, une faute ou une idée ? Ouvrez une *issue* ou une *pull request* : la plupart des corrections se font dans `questions.json` (gardez l'index `a` aligné sur le tableau `o`). Indiquez la source, idéalement le guide officiel [Découvrir le Canada](https://www.canada.ca/fr/immigration-refugies-citoyennete/organisation/publications-guides/decouvrir-canada.html).

## Licence

Code sous licence [MIT](LICENSE).
