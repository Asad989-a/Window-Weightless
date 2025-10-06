# Window Weightless – The Astronaut Experience

An immersive space training experience built with Next.js App Router, Three.js, Tailwind, SWR, and Framer Motion. Features a 360° ISS panorama, NBL simulator, voice narration, quiz + leaderboard, feedback, JWT auth, dashboard, NASA APOD, voice navigation, and an admin panel.

## Notes
- This preview uses in-memory storage. To enable JWT security, set `JWT_SECRET` in your Vercel Project Settings.
- Optional: Set `NASA_API_KEY` for higher NASA APOD limits (falls back to `DEMO_KEY`).
- MongoDB persistence can be added by wiring `app/api/*` routes to a Mongo client using `MONGODB_URI`.

## Pages
- `/` Home
- `/panorama` 360° viewer
- `/nbl` NBL simulator
- `/quiz` Quiz and leaderboard
- `/dashboard` Progress & achievements
- `/gallery` Images & video
- `/admin` Admin (first registered user is admin)
- `/training` Training timeline
- `/auth` Login/Register

## Design
- Uses semantic tokens from globals.css. Dark/Light mode via toggle. Framer Motion for polish.
