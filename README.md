This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.


[//]: # (=================================================================================================&#40;&#41;)
[//]: # (=================================================================================================&#40;&#41;)

## Movie App (Next.js+TMDb)

A web application for browsing movies with detailed information, ratings, and cast.  
Built with Next.js 15+, TypeScript and TMDb API

---

## Features
- Search for movies and view details (title, overview, release date, budget, revenue, etc.).
- Watch trailers (YouTube embeds).
- Browse image galleries and production company logos.
- Star rating system with:
    - TMDb user ratings (via account session).
    - Guest ratings (via cookies).
    - Ability to remove rating.
- Cast list with actor photos and roles.
- Responsive layout with modern UI.

---

## Project Structure
/app Next.js app directory
/components Reusable UI components
/css_modules CSS Modules for styling
/models TypeScript interfaces
/services TMDb API service functions
/server_actions Server Actions (rating, removing rating, etc.)

## Installation & Setup

1. Clone the repo:
   ```bash
   git clone https://github.com/your-username/movie-app.git
   cd movie-app
2. Install dependencies:
npm install

3. API keys:
In this repo I keep my own TMDb keys in .env.local
You can use them out of the box, but it’s recommended to create your own free account at TMDb
and generate your personal API key.

4. If you want to override, create .env.local and add:
TMDB_API_KEY=your_api_key_here
TMDB_API_READ_ACCESS_TOKEN=your_token_here
NEXT_PUBLIC_APP_URL=http://localhost:3000
TMDB_BASE_URL=https://api.themoviedb.org/3

5. Run the dev server:
npm run dev

6. Open http://localhost:3000