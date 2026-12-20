## Crocus Crochet

A full-stack e-commerce website for a small handmade crochet business.
Customers browse products and place Cash on Delivery (COD) orders as guests;
store owners manage products, orders and stock through a protected admin portal.

> Store name: crocuscrochet. Logo and contact details are placeholders for now.

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, JavaScript, Tailwind CSS, React Router, Axios |
| Backend | Node.js, Express.js (REST API, `/api/v1`) |
| Database | PostgreSQL (Neon) with Prisma ORM |
| Images | Cloudinary |
| Hosting | Netlify (frontend), Render (backend) |

## Project Structure

```
crochet-store/
├── client/   # React + Vite storefront and admin portal
└── server/   # Express REST API and Prisma schema
```

## Development Status

| Phase | Description | Status |
|---|---|---|
| 1 | Planning and architecture | Done |
| 2 | Project setup | In progress |
| 3 | Database implementation | Pending |
| 4 | Backend development | Pending |
| 5 | Customer frontend | Pending |
| 6 | Admin frontend | Pending |
| 7 | Integration and testing | Pending |
| 8 | Deployment | Pending |

## Getting Started

Setup instructions will be added as each part of the project is built.

## Security Notes

- Real secrets (database URL, JWT secret, Cloudinary keys, admin password) live
  only in local `.env` files, which are never committed.
- Each app provides an `.env.example` listing the variable names it needs.