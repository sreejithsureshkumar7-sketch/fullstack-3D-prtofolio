# Fullstack 3D Portfolio — Sreejith S

Developer-terminal style portfolio for **Sreejith S**, CodeQor founder and
web & app developer from Chennai, 2nd-year Computer Science student at
Madha Arts and Science College.

Graphite black, electric cyan, monospace labels, floating wireframe 3D
geometry and sharp rectangular project cards. Real projects: Madha
Attendance, CodeQor EventLive, Population City, Zombie City Survival,
Turbo World Adventure, CodeQor, LegalEase, REVERSEMARKET, EventMediaHub.

GitHub: https://github.com/sreejithsureshkumar7-sketch

## Structure
- `public/` — the portfolio UI (`index.html`, `style.css`, `script.js`), no build step
- `server/` — Node/Express backend (contact form API at `POST /api/contact`)

## Run locally
```bash
npm install
npm start
```
Open: http://localhost:5000

The `public/` folder can also be served on its own as a static site;
the contact form needs the backend running to deliver messages.

## Optional MongoDB
Create `.env` file from `.env.example` and add your MongoDB URI.
