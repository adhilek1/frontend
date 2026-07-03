# FIFA World Cup 2026 Prediction Platform

Premium React and Node scaffold for a 48-team World Cup prediction experience.

## Features

- React, TypeScript, Tailwind CSS, React Router, Zustand, and Framer-ready UI structure.
- Uses only the provided World Cup 2026 images in `src/assets`.
- 12 groups, 48 teams, 72 group matches, live standings, best 8 third-place qualification, and 32-team knockout progression.
- Knockout matches block draw progression until a penalty winner is selected.
- Home, group prediction, knockout bracket, team details, leaderboard, and admin dashboard screens.
- Express API scaffold with JWT auth, MongoDB models, rate limiting, prediction save/share routes, admin team/result routes, and indexes.

## Run

```bash
npm install
npm run dev
```

API server:

```bash
cp .env.example .env
npm run server
```

## Environment

```env
MONGODB_URI=mongodb://localhost:27017/wc2026
JWT_SECRET=replace-with-a-long-secret
CLIENT_ORIGIN=http://localhost:5173
PORT=4000
```

## Production Notes

- Put Cloudinary upload signatures behind authenticated admin endpoints.
- Store official match deadlines and reject prediction edits after deadline.
- Add Redis-backed rate limiting for multi-instance deployments.
- Add prediction scoring jobs after official results are marked final.
- Serve optimized image variants from a CDN once deployed.
