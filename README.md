# Rohit — MERN Portfolio
npm install && npm run dev   (http://localhost:5173)

Edit your content in src/data/ (personal.js, projects.js, skills.js, education.js).
- Project links: fill liveUrl / githubUrl in projects.js (empty = disabled button, no fake links). Add screenshots via `image` (put files in /public).
- Resume: drop resume.pdf into /public.
- Contact form: copy .env.example to .env and add your EmailJS service/template/public key. Template variables: from_name, from_email, subject, message, reply_to.
- Deploy: push to GitHub, import in Vercel (Vite preset). Add the same env vars there.
