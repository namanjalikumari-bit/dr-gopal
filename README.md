# Dr. Gopal — Doctor Appointment Website (MERN)

Website for **Dr. Gopal, MBBS General Physician (Bhankrota, Jaipur)** — works locally and deploys free on **Vercel + Render + MongoDB Atlas** (see `DEPLOYMENT.md`).
No paid services anywhere. Payment is optional — booking always works without it.

## Stack
- **Frontend:** React 18 (Vite) + Tailwind CSS + React Router + Axios
- **Backend:** Node.js + Express + Mongoose, JWT admin auth, Multer (local) / Cloudinary (deploy) uploads via `UPLOAD_MODE`
- **Database:** Local MongoDB or MongoDB Atlas free tier

## Quick start

### 1. Backend
```bash
cd server
cp .env.example .env        # then edit values (especially JWT_SECRET and ADMIN_PASSWORD)
npm install
npm run seed:admin          # creates the admin user with a hashed password
npm run dev                 # http://localhost:5000
```
Requires MongoDB running locally (`mongodb://127.0.0.1:27017`) **or** put your
Atlas free-tier URI in `MONGO_URI`.

### 2. Frontend
```bash
cd client
npm install
npm run dev                 # http://localhost:5173
```
Vite proxies `/api` and `/uploads` to the backend, so no CORS setup is needed in dev.

### 3. Log in to admin
Open `http://localhost:5173/admin/login` and use the email/password from `server/.env`.

## What's included
- 11 pages: Home, About, Services, Book Appointment, Report Upload, FAQ,
  Contact, Privacy Policy, Medical Disclaimer, Admin Login, Admin Dashboard
- Double-booking guard: confirming an already-confirmed date+time slot shows a
  warning in admin with an explicit override
- Appointment booking with **optional payment** (UPI deep link placeholder, no gateway)
  and optional report attachment; auto-generated appointment ID (`APT-YYYYMMDD-XXXX`)
- Standalone report upload (PDF/JPG/PNG, 5 MB limit, type-validated)
- Contact query form → MongoDB
- Admin dashboard: stats cards, search by name/phone/ID, filter by status/type/date,
  status updates, report view/download + reviewed toggle, query delete
- MongoDB collections: appointments, patients, reports, contactqueries, admins
- Security: JWT-protected admin routes, bcrypt-hashed admin password (seed script),
  helmet, mongo-sanitize, rate limiting (stricter on public forms + login),
  honeypot anti-spam field, server-side validation, upload type/size checks
- SEO: per-page titles + meta descriptions, OG tags, semantic HTML,
  robots.txt + sitemap.xml placeholders, lazy-loaded routes

## Before any real/production use
1. **Uploads:** set `UPLOAD_MODE=cloudinary` + Cloudinary keys on Render (free-tier
   disk is ephemeral). Local mode is for testing only.
2. **UPI ID:** replace `YOUR_UPI_ID@upi` in `client/src/data/doctor.js`.
3. **Secrets:** set a long random `JWT_SECRET` and a strong `ADMIN_PASSWORD`.
4. **Domain:** update `robots.txt`, `sitemap.xml`, canonical/OG URLs in `index.html`.
5. **Map:** replace the Google Map placeholder on the Contact page with the clinic iframe.
6. **Doctor photo:** replace the "Dr" monogram block in `Home.jsx` with a real
   optimized photo (with an alt tag).

## Folder structure
```
client/
  public/            robots.txt, sitemap.xml, favicon
  src/
    components/      Navbar, Footer, StickyContact, Spinner, Alert, PageHeader
    pages/           all public pages
    admin/           AdminLogin, AdminDashboard, ProtectedRoute, StatusBadge
    services/        axios instance
    data/            doctor.js (single source of clinic details)
    hooks/           usePageMeta (SEO)
server/
  config/ models/ routes/ controllers/ middleware/ scripts/ uploads/
  server.js, .env.example
```
