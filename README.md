# 🌸 Bloom 22

Application web de suivi personnel avec un compagnon IA.

**Démo en ligne :** https://bloom-22-qvcv.vercel.app

## Fonctionnalités

- Inscription et connexion
- Compagnon IA
- Objectifs, planning et habitudes
- Journal
- Analyses
- Thème clair et sombre

## Installer l’application

Bloom 22 est une PWA : ouvrez la démo, puis :

- **Android (Chrome) :** ⋮ → Installer l’application
- **iPhone (Safari) :** Partager → Sur l’écran d’accueil
- **PC (Edge) :** ⋯ → Applications → Installer ce site en tant qu’application
- **PC (Chrome) :** icône d’installation dans la barre d’adresse

Une connexion internet reste nécessaire pour les données et l’IA.

## Technologies

- **Frontend :** React, Vite, Tailwind CSS, Axios, vite-plugin-pwa
- **Backend :** Node.js, Express
- **Base de données :** PostgreSQL avec Prisma (Neon en ligne)
- **IA :** API Groq
- **Hébergement :** Vercel

## Installation locale

Prérequis : Node.js et PostgreSQL.

```bash
git clone https://github.com/dou2004/bloom-22.git
cd bloom-22
```

### Backend

Créez le fichier `server/.env` :

```env
PORT=5000
CLIENT_URL=http://localhost:5173
DATABASE_URL="postgresql://UTILISATEUR:MOT_DE_PASSE@localhost:5432/bloom-22?schema=public"
JWT_SECRET=VOTRE_SECRET
GROQ_API_KEY=VOTRE_CLE_GROQ
GROQ_MODEL=openai/gpt-oss-120b
```

Puis :

```bash
cd server
npm install
npx prisma migrate deploy
npm run dev
```

### Frontend

Dans un second terminal, depuis la racine du projet :

```bash
cd client
npm install
npm run dev
```

L'application est disponible sur http://localhost:5173.

## Déploiement

Deux projets Vercel sont créés à partir de ce dépôt :

| Projet | Dossier racine | Variables d'environnement |
| --- | --- | --- |
| Backend | `server` | `DATABASE_URL`, `JWT_SECRET`, `GROQ_API_KEY`, `GROQ_MODEL`, `CLIENT_URL` |
| Frontend | `client` | `VITE_API_URL=/api` |

Le fichier `client/vercel.json` redirige les appels `/api` vers le backend.
