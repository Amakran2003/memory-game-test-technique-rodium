# Memory Game - Test Technique Rodium

[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-14%2B-green?logo=node.js)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-5.2-black?logo=express)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-green?logo=mongodb)](https://www.mongodb.com)
[![Jest](https://img.shields.io/badge/Jest-29.7-red?logo=jest)](https://jestjs.io)
[![Cypress](https://img.shields.io/badge/Cypress-15.7-green?logo=cypress)](https://cypress.io)
[![License](https://img.shields.io/badge/License-MIT-yellow)](LICENSE)

> Un Memory Game full-stack avec React, Node.js et MongoDB
>
> **Test technique proposé par [Paul Hatte](https://github.com/paulhatte)**

## 🚀 Démo en ligne

- **Frontend** : https://amakran2003.github.io/memory-game-test-technique-rodium
- **Backend API** : https://memory-game-test-technique-rodium.onrender.com
- **Docs Swagger** : https://memory-game-test-technique-rodium.onrender.com/api-docs

## Table des matières

- [Démarrage rapide](#démarrage-rapide)
- [Lancer les tests](#lancer-les-tests)
- [Architecture](#architecture)
- [Documentation API](#documentation-api)
- [Fonctionnalités](#fonctionnalités)
- [Structure du projet](#structure-du-projet)

---

## Démarrage rapide

### Prérequis
- Node.js v14+
- npm

### Installation

```bash
git clone https://github.com/Amakran2003/memory-game-test-technique-rodium.git
cd memory-game-test-technique-rodium
npm install
```

### Développement

**Frontend** (http://localhost:3000)
```bash
npm run dev:frontend
```

**Backend** (http://localhost:3001)
```bash
npm run dev:backend
```

---

## Lancer les tests

### Tests E2E Frontend (Cypress)

**Mode interactif** 
```bash
cd frontend && npm run cypress:open
```

**Mode headless**
```bash
npm run test:frontend
```

**Couverture : 25+ tests** couvrant Modal, Gameplay, et Scoreboard

### Tests unitaires Backend (Jest)

```bash
npm run test:backend
```

**Couverture : 15+ tests** couvrant GET, POST, et scénarios d'erreur (100% de réussite)

---

## Architecture

### Stack Frontend
- **React 19** - Librairie UI
- **Cypress 15.7** - Tests E2E
- **Prettier 3.7** - Formatage de code

### Stack Backend
- **Express 5.2** - API REST
- **MongoDB Atlas** - Base de données
- **Mongoose 9.0** - ODM
- **Jest 29.7** - Tests unitaires
- **Swagger** - Documentation API

### Flux des données

```
Client (React)
    ↓
Modal (entrer le pseudo)
    ↓
Board (jouer)
    ↓
saveScore() → POST /api/scores → MongoDB
    ↓
ScoreBoard (voir le classement)
    ↓
GET /api/scores ← MongoDB
```

---

## Documentation API

### Endpoints

**GET** `/api/scores`
- Retourne tous les scores triés par coups (asc) → temps (asc) → date (asc)
- Réponse : `{ success: true, data: [...], count: N }`

**POST** `/api/scores`
- Crée un nouveau score
- Corps : `{ pseudo: string, coups: number, time: number }`
- Validation : pseudo (2-50 caractères), coups (min 1), time (min 0)
- Réponse : `{ success: true, message: "Score sauvegardé" }`

### Docs API interactifs

```bash
npm run dev:backend
# Ensuite visitez http://localhost:3001/api-docs
```

### Schéma Score

```javascript
{
  pseudo: String (2-50 caractères, trimé),
  coups: Number (min 1),
  time: Number (min 0),
  date: Date (défaut: maintenant),
  createdAt: Date,
  updatedAt: Date
}
```

---

## Fonctionnalités

✅ Plateau 4x4 (8 paires)  
✅ Animation flip (CSS 3D)  
✅ Chronomètre automatique (démarre au 1er clic)  
✅ Compteur de coups  
✅ Pause/Reprendre  
✅ Modal avec validation du pseudo (min 2 caractères)  
✅ Persistance des scores (API + fallback localStorage)  
✅ Classement par coups → temps  
✅ Design responsive  
✅ Couverture complète des tests E2E  
✅ Tests Jest avec 100% de réussite  
✅ Docs Swagger  
✅ CORS configuré  

---

## Structure du projet

```
.
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Board.js          # Logique du jeu
│   │   │   ├── Card.js           # Composant carte (animation flip)
│   │   │   ├── GameOver.js       # Écran de fin
│   │   │   ├── Modal.js          # Saisie du pseudo
│   │   │   ├── ScoreBoard.js     # Classement
│   │   │   └── data.js           # Images/données des cartes
│   │   ├── App.js                # Composant principal
│   │   ├── index.js              # Point d'entrée
│   │   └── styles.css            # Styles
│   ├── cypress/
│   │   └── e2e/
│   │       └── memory-game.cy.js # 25+ tests E2E
│   └── package.json
├── backend/
│   ├── routes/
│   │   └── scores.route.js       # Endpoints API
│   ├── models/
│   │   └── Score.js              # Schéma Mongoose
│   ├── config/
│   │   └── db.js                 # Connexion MongoDB
│   ├── test/
│   │   ├── jest.config.js        # Config tests
│   │   └── __tests__/
│   │       └── scores.test.js    # 15 tests unitaires
│   ├── app.js                    # Setup Express
│   ├── swagger.js                # Spec Swagger
│   └── package.json
├── package.json                  # Config monorepo
└── README.md
```

---

## Stratégie de fallback

Si le backend n'est pas disponible :
- Les scores sont sauvegardés automatiquement dans **localStorage**
- L'app reste complètement fonctionnelle hors ligne
- Quand le backend revient, les scores peuvent être synchronisés

---

## Licence

MIT

---

Fait avec ❤️ pour le test technique Rodium par **Abderrazaq MAKRAN**  

