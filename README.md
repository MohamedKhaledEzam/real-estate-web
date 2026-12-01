# EstateHub - Real Estate Web App

A complete React + Vite frontend MVP for a real estate platform.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Demo accounts

Admin:
- Email: admin@estatehub.com
- Password: admin123

Normal user:
- Use any valid email and a password of at least 6 characters.

## Included features

- Responsive home page
- Property listings with search and filters
- Property details and inquiry form
- Register and login
- Favorites saved in localStorage
- Admin dashboard for adding, editing, and deleting listings
- Inquiry inbox for admins
- Mock data so the app works without a backend

## Connect the backend later

1. Copy `.env.example` to `.env`.
2. Set `VITE_API_URL` to the deployed backend URL.
3. Replace the mock data calls in the pages with the Axios functions in `src/services/api.js`.
4. Keep the existing response shape or update the components to match the backend contract.

## Deploy

Push to GitHub, import the repository into Vercel, and add `VITE_API_URL` in the Vercel environment variables.
