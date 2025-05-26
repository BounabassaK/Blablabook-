# Blabla-Book

![Node](https://img.shields.io/badge/Node.js-18%2B-68A063?style=flat)
![React](https://img.shields.io/badge/React-19.x-blue?style=flat&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind-19B1B9?style=flat)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

## 📋Présentation du projet

BlaBlaBook est une plateforme communautaire dédiée aux passionnés de lecture. Ici, vous pouvez explorer une large sélection de livres, noter ceux
que vous avez lus, sauvegarder ceux que vous souhaitez lire, et surtout... partager vos avis avec d'autres lecteurs !

## 🚀 Mettre en place l'environnement de travail

### Installer les dépendances côté Back

```bash
# Depuis la racine du projet, se placer dans le répertoire back
cd back/

# Installer les dépendances
npm install
```

### Mettre en place les variables d'environnement

```bash
cp .env.example .env
```

### Mettre en place la base de données

```bash
# Créer la base de données
npm run db:create

# Charger les données présentes dans le fichier de seed
npm run db:seed

# Créer à la fois un admin, un utilisateur et générer des notes aléatoirement
npm run create:all
```

### Installer les dépendances côté Front

```bash
# Depuis la racine du projet, se placer dans le répertoire Front
cd front/

# Installer les dépendances
npm install
```

### Mettre en place les variables d'environnement

```bash
cp .env.example .env
```

Remplacer ensuite les variables du fichier `.env` par celles souhaitées.

## 🧾 Documentation de l'API

Une documentation Swagger est consultable sur l'URL `/api-docs`

### En serveur local

1. Dans le répertoire `Back`, démarrer l'API à l'aide de la commande `npm run dev`.

2. Dans votre navigateur, rendez-vous sur l'adresse `http://localhost:3000/api-docs`

### En ligne depuis Render

Sinon, la documentation Swagger est disponible [ici](https://blablabook-wjdc.onrender.com/api-docs/)

## 📄 Licence

Ce projet est sous licence MIT

## 👥 Auteurs

- [Amandine Bluteau](https://github.com/AmndineBlt)
- [Axel Chateauneuf](https://github.com/Axel-Chat)
- [Bounabassa Kébé](https://github.com/BounabassaK)
- [Guilhem Allègre](https://github.com/Guilhem-allegre)
- [Mickaël Bourdet](https://github.com/Mickael-Bourdet)
