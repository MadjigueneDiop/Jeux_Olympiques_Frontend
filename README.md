# Plateforme de gestion des Jeux Olympiques — Frontend

Application React consommant l'API REST de la plateforme de gestion des Jeux
Olympiques (athlètes, disciplines, épreuves, résultats, tableau de bord).

Ce dépôt contient uniquement le frontend. Le backend (API REST, service SOAP,
base MongoDB) est un projet séparé.

## Technologies utilisées

- **React** (Create React App)
- **React Router** — navigation entre les pages
- **Axios** — client HTTP vers l'API REST
- **Tailwind CSS** — styles utilitaires
- **lucide-react** — icônes

## Architecture du projet

```
src/
├── components/         # Composants réutilisables (tableaux, formulaires)
│   ├── AthleteForm.jsx
│   ├── AthleteTable.jsx
│   ├── DisciplineForm.jsx
│   ├── DisciplineTable.jsx
│   ├── EpreuveForm.jsx
│   ├── EpreuveTable.jsx
│   ├── ResultatForm.jsx
│   └── ResultatTable.jsx
│
├── pages/               # Pages de l'application, une par ressource
│   ├── athletes/
│   │   ├── Athletes.jsx        # Liste, recherche multicritère, création
│   │   ├── AthleteDetails.jsx  # Fiche détaillée d'un athlète
│   │   ├── CreateAthlete.jsx   # Page dédiée de création
│   │   └── EditAthlete.jsx     # Modification d'un athlète
│   ├── disciplines/
│   │   └── Disciplines.jsx     # CRUD disciplines
│   ├── epreuves/
│   │   └── Epreuves.jsx        # CRUD épreuves, filtrage par date/discipline
│   ├── resultats/
│   │   └── Resultats.jsx       # Enregistrement des résultats, filtrage par épreuve
│   ├── Dashboard.jsx           # Statistiques globales (cartes, classements)
│   └── Medals.jsx              # Classement des médailles par pays, export CSV
│
├── services/            # Couche d'accès à l'API REST (un fichier par ressource)
│   ├── api.js               # Instance axios configurée (baseURL)
│   ├── Athleteapi.js
│   ├── Disciplineapi.js
│   ├── Epreuveapi.js
│   └── Resultatapi.js
│
└── layouts/
    └── MainLayout.jsx    # Mise en page commune (navigation, structure de page)
```

## Principes de conception

- **Un service par ressource** (`Athleteapi.js`, `Disciplineapi.js`, etc.) : centralise
  tous les appels HTTP vers une ressource donnée (`list`, `get`, `create`,
  `updatePartial`, `remove`), pour éviter de dupliquer des appels `fetch`/`axios`
  dans chaque page.
- **Un formulaire réutilisé pour la création et la modification** (ex. `AthleteForm.jsx`)
  au lieu d'avoir deux formulaires quasi identiques par ressource.
- **Les listes déroulantes de relations** (discipline dans un athlète ou une épreuve,
  athlète et épreuve dans un résultat) chargent les vraies données depuis l'API et
  envoient leur identifiant (`_id`), plutôt que des valeurs texte codées en dur —
  cohérent avec les références Mongoose (`ObjectId`) du backend.

> **Exception** : `Dashboard.jsx` appelle directement l'instance axios (`services/api.js`)
> pour ses 5 endpoints `/dashboard/...`, sans service dédié — à la différence des autres
> pages qui passent toutes par un fichier `Xxxapi.js`.

## Connexion à l'API

L'URL de base de l'API REST est définie dans `src/services/api.js` :

```js
const api = axios.create({
  baseURL: "http://localhost:5000/api/v1",
});
```

À adapter si l'API tourne sur une autre adresse (déploiement, changement de port).

## Démarrage

```bash
npm install
npm start
```

L'application est disponible sur `http://localhost:3000`. Le backend (API REST)
doit être démarré séparément et joignable à l'URL configurée dans `api.js`.

## Scripts disponibles

| Commande        | Description                                      |
| ---------------- | ------------------------------------------------- |
| `npm start`       | Lance l'application en mode développement          |
| `npm run build`   | Génère la version de production dans `build/`       |
| `npm test`        | Lance les tests                                     |