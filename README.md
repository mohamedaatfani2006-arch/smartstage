# SmartStage
**Nom et prénom : Mohamed ATFANI

Consultation et gestion d'offres de stage (M117, EST Béni Mellal).

## Architecture
```mermaid
flowchart LR
  React --> Controller[Controller NestJS] --> Service[Service NestJS] --> Prisma --> MySQL[(MySQL)]
  Controller -- JSON --> React
```

## Prérequis
Node.js 22 LTS, pnpm 10, XAMPP (Apache et MySQL), Git.

## Installation
1. Démarrer Apache et MySQL, puis créer dans phpMyAdmin une base **vide** `smartstage`.
2. Backend :
```bash
cd backend
cp .env.example .env      # adapter les identifiants MySQL
pnpm install
pnpm prisma migrate dev --name init   # crée la table stages
pnpm prisma generate
pnpm start:dev            # http://localhost:3000
```
3. Insérer les données initiales : `docs/requetes.sql`.
4. Frontend (second terminal) :
```bash
cd frontend
cp .env.example .env
npm install
npm run dev               # http://localhost:5173
```

## API
| Méthode | Route |
|---|---|
| GET | /stages, /stages/:id, /stages/ville/:ville |
| POST | /stages |
| PATCH, DELETE | /stages/:id |

## Captures
Ajouter les images dans `docs/`.
