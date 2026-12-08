# Citoyenneté canadienne · 500 questions

Application web de pratique pour l'examen de citoyenneté canadienne : 500 questions à choix multiples (basées sur la vidéo « 500 Questions Citoyenneté Canadienne 2026 » et le guide *Découvrir le Canada*), avec explications, suivi de progression, révision des erreurs, favoris et examen blanc chronométré (20 questions, 30 min, 15/20 pour réussir).

- `index.html` : l'application (HTML/CSS/JavaScript, sans dépendance ni étape de build)
- `questions.json` : les questions (`q`), choix (`o`), index de la bonne réponse (`a`) et explication (`e`)

La progression est enregistrée dans le navigateur (localStorage).

## Lancer en local

```bash
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Déploiement

Site statique : déployé sur Netlify depuis la branche `main` (aucune commande de build, dossier de publication = racine).
