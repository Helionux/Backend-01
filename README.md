# API Bibliotheque

API REST de gestion d'une bibliotheque construite avec `Node.js`, `Express` et `MongoDB`.

Elle permet de gerer :
- l'authentification avec `register` et `login`
- les utilisateurs
- les livres
- les categories
- les emprunts
- les roles `reader`, `librarian` et `admin`
- la documentation Swagger

## Technologies

- `Node.js`
- `Express`
- `MongoDB`
- `Mongoose`
- `Swagger UI`

## Structure

```txt
src/
├── app.js
├── config/
├── controllers/
├── docs/
├── middlewares/
├── models/
├── routes/
└── utils/
```

## Installation

```bash
npm install
```

## Configuration

Cree un fichier `.env` a la racine du projet avec :

```env
PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>
JWT_SECRET=your_jwt_secret
```

## Lancer le projet

En developpement :

```bash
npm run dev
```

En mode normal :

```bash
npm start
```

Le serveur sera disponible sur :

```txt
http://localhost:3000
```

## Documentation Swagger

Swagger UI :

```txt
http://localhost:3000/api/docs
```

Document JSON OpenAPI :

```txt
http://localhost:3000/api/docs.json
```

## Authentification

### Inscription

Route :

```txt
POST /api/auth/register
```

Exemple de body :

```json
{
  "firstName": "Paul",
  "lastName": "Nana",
  "email": "paul@gmail.com",
  "password": "12345678",
  "phone": "690000000"
}
```

Important :
- l'inscription publique cree uniquement des comptes `reader`
- un utilisateur ne peut pas devenir `admin` ou `librarian` via `register`

### Connexion

Route :

```txt
POST /api/auth/login
```

Exemple de body :

```json
{
  "email": "paul@gmail.com",
  "password": "12345678"
}
```

### Utiliser le token

Pour acceder aux routes protegees :

```txt
Authorization: Bearer TON_TOKEN
```

## Roles

### `reader`

- peut se connecter
- peut consulter son profil via `/api/auth/me`
- peut consulter les livres et categories si authentifie

### `librarian`

- peut gerer les livres
- peut gerer les categories
- peut creer et retourner les emprunts

### `admin`

- a tous les droits du `librarian`
- peut gerer les utilisateurs
- peut acceder aux routes reservees admin

## Endpoints principaux

### Health

- `GET /api/health`

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me`
- `GET /api/auth/admin-only`

### Users

- `GET /api/users`
- `GET /api/users/:id`
- `POST /api/users`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`

### Books

- `GET /api/books`
- `GET /api/books/:id`
- `POST /api/books`
- `PUT /api/books/:id`
- `DELETE /api/books/:id`

### Categories

- `GET /api/categories`
- `GET /api/categories/:id`
- `POST /api/categories`
- `PUT /api/categories/:id`
- `DELETE /api/categories/:id`

### Emprunts

- `GET /api/emprunts`
- `POST /api/emprunts`
- `PUT /api/emprunts/:id/return`

## Exemple de creation de categorie

```json
{
  "name": "Informatique",
  "description": "Livres techniques et programmation"
}
```

## Exemple de creation de livre

```json
{
  "title": "Node.js pour debutants",
  "author": "Marc Tchiotsop",
  "description": "Introduction a Node.js et Express",
  "isbn": "9781234567890",
  "publishedYear": 2024,
  "category": "ID_DE_LA_CATEGORIE",
  "totalCopies": 5,
  "availableCopies": 5
}
```

## Exemple de creation d'emprunt

```json
{
  "user": "ID_DE_L_UTILISATEUR",
  "book": "ID_DU_LIVRE",
  "dueDate": "2026-05-01T00:00:00.000Z"
}
```

## Notes

- les routes protegees necessitent un token Bearer
- certaines routes sont reservees selon le role
- la documentation Swagger est le moyen le plus simple pour tester l'API rapidement
