# CRI Laâyoune – Application de Gestion des Événements

Application web complète de gestion des événements pour le Centre Régional d'Investissement (CRI) de Laâyoune.

## Stack Technique

| Couche      | Technologie                    |
|-------------|-------------------------------|
| Frontend    | React 18 + Vite 5             |
| Backend     | Java 17 + Spring Boot 3.2     |
| Base de données | MySQL 8                   |
| Communication | REST API + Axios            |

---

## Prérequis

- **Java 17+** (`java -version`)
- **Maven 3.8+** (`mvn -version`)
- **Node.js 18+** (`node -v`)
- **MySQL 8+** en cours d'exécution sur le port 3306
- **Git**

---

## Installation et Lancement

### 1. Base de données MySQL

Créez la base de données (elle sera aussi créée automatiquement au démarrage) :

```sql
CREATE DATABASE IF NOT EXISTS cri_events_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. Backend – Spring Boot

```bash
cd backend

# Compiler et lancer
mvn spring-boot:run
```

Le serveur démarre sur **http://localhost:8080**

> Configurer les identifiants MySQL dans `src/main/resources/application.properties` si nécessaire.

### 3. Frontend – React (Vite)

```bash
cd frontend

# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev
```

L'application est accessible sur **http://localhost:5173**

---

## Endpoints API REST

Base URL : `http://localhost:8080/api/events`

| Méthode | Endpoint              | Description                    | Body (JSON)          |
|---------|-----------------------|--------------------------------|----------------------|
| `GET`   | `/api/events`         | Liste tous les événements      | —                    |
| `GET`   | `/api/events/{id}`    | Détails d'un événement         | —                    |
| `POST`  | `/api/events`         | Créer un événement             | Event object         |
| `PUT`   | `/api/events/{id}`    | Modifier un événement          | Event object         |
| `DELETE`| `/api/events/{id}`    | Supprimer un événement         | —                    |

### Exemple de body JSON (POST / PUT)

```json
{
  "titre": "Forum d'Investissement Régional 2024",
  "description": "Rencontre annuelle des investisseurs et porteurs de projets.",
  "date": "2024-06-15T09:00:00",
  "lieu": "Salle de conférence CRI Laâyoune",
  "image": "https://exemple.com/forum.jpg",
  "organisateur": "CRI Laâyoune"
}
```

### Codes de réponse

| Code | Description                   |
|------|-------------------------------|
| 200  | Succès                        |
| 201  | Créé avec succès              |
| 204  | Supprimé (sans contenu)       |
| 404  | Événement non trouvé          |
| 400  | Données invalides             |

---

## Structure du Projet

```
soukaina_projet/
├── backend/
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/cri/events/
│       │   ├── CriEventsApplication.java
│       │   ├── config/CorsConfig.java
│       │   ├── controller/EventController.java
│       │   ├── model/Event.java
│       │   ├── repository/EventRepository.java
│       │   └── service/EventService.java
│       └── resources/
│           └── application.properties
│
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── api/eventApi.js
        ├── styles/global.css
        ├── components/
        │   ├── Navbar.jsx
        │   ├── EventCard.jsx
        │   └── EventForm.jsx
        └── pages/
            ├── HomePage.jsx
            ├── EventDetailPage.jsx
            ├── AddEventPage.jsx
            ├── ManagePage.jsx
            └── EditEventPage.jsx
```

---

## Pages de l'Application

| Route           | Page                  | Description                              |
|-----------------|-----------------------|------------------------------------------|
| `/`             | Accueil               | Grille de cartes de tous les événements  |
| `/events/:id`   | Détail événement      | Informations complètes d'un événement    |
| `/add`          | Ajouter               | Formulaire de création                   |
| `/manage`       | Gestion               | Tableau de gestion (modifier/supprimer)  |
| `/edit/:id`     | Modifier              | Formulaire pré-rempli de modification    |

---

## Tests avec Postman

Importez cette collection dans Postman :

1. **GET tous les événements** : `GET http://localhost:8080/api/events`
2. **GET un événement** : `GET http://localhost:8080/api/events/1`
3. **POST créer** : `POST http://localhost:8080/api/events` + body JSON ci-dessus
4. **PUT modifier** : `PUT http://localhost:8080/api/events/1` + body JSON
5. **DELETE supprimer** : `DELETE http://localhost:8080/api/events/1`

> Pensez à activer le header `Content-Type: application/json` pour POST et PUT.
