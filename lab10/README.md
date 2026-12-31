# Lab 10: Library API with Docker and GitHub Actions

**Youssef Mohamed Wafaey Abouelseoud Hafez (24P0177)**, CSE343 Web Development

## Run
```bash
npm install
docker compose up --build
docker compose exec api node seed.js
```
Open http://localhost:3000

## Endpoints
| Method | Path | Action |
|---|---|---|
| GET | /api/health | Health check |
| GET | /api/books?genre=&search= | List books |
| GET, PUT, DELETE | /api/books/:id | Read, update, delete |
| POST | /api/books | Add a book |
| PATCH | /api/books/:id/borrow, /return | Borrow or return a copy |

## Test
`npm test`

## Deploy on Railway
Deploy from GitHub with root directory `/lab10`, add MongoDB, set `MONGO_URI=${{MongoDB.MONGO_URL}}`, then generate a domain.

## Reference
Lab structure based on Ahmed Ashraf Ali Ibrahim's Lab 10.
