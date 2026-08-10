# Hideaway Haven

Luxury guesthouse website scaffold built with Next.js (App Router), TypeScript, Tailwind CSS and Firebase.

## Getting started

1. Copy `.env.example` to `.env.local` and fill in values.
2. Install dependencies:

```bash
npm install
```

3. Run development server:

```bash
npm run dev
```

4. Build for production:

```bash
npm run build
npm run start
```

## Deployment

This project is designed for Firebase Hosting. See `firebase.json` and `.firebaserc`.

```bash
firebase login
firebase init
firebase deploy --only hosting
```

Additional build and deployment steps:

1. Generate `public/sitemap.xml` (run locally before deploy):

```bash
node src/app/sitemap-generator.ts
```

2. Build and deploy:

```bash
npm run build
firebase deploy --only hosting
```

Serverless functions (email confirmations) can be added under the `functions/` folder and deployed via `firebase deploy --only functions`.

Full deployment (hosting + functions):

```bash
# ensure you are logged in: firebase login
npm run build
node src/app/sitemap-generator.ts
firebase deploy --only hosting,functions
```

Notes:
- You must run `firebase login` locally and have the Firebase CLI installed.
- Set your Firebase project in `.firebaserc` or via `firebase use --add` before deploying.
- For Cloud Functions email sending, configure API keys in `functions` environment (e.g. SendGrid) and update `functions/index.ts`.

