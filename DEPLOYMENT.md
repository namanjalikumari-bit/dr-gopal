# Deployment Guide — Dr. Gopal Website
Free-tier stack: **Vercel** (frontend) + **Render** (backend) + **MongoDB Atlas** (database) + **Cloudinary** (report files). No paid service anywhere.

---

## 1. Run locally first

```bash
# Backend
cd server
cp .env.example .env          # edit JWT_SECRET + ADMIN_PASSWORD at minimum
npm install
npm run seed:admin
npm run dev                   # http://localhost:5000

# Frontend (new terminal)
cd client
npm install
npm run dev                   # http://localhost:5173
```
Keep `UPLOAD_MODE=local` for local testing. Leave `VITE_API_BASE_URL` empty locally — the Vite proxy handles it.

---

## 2. MongoDB Atlas (free tier)

1. Sign up at mongodb.com/atlas → create a **free M0 cluster** (pick a Mumbai/Singapore region).
2. **Database Access** → Add New Database User → username + strong password (Read and write).
3. **Network Access** → Add IP Address → `0.0.0.0/0` (Allow access from anywhere — needed because Render IPs change).
4. **Connect → Drivers** → copy the connection string, e.g.
   `mongodb+srv://USER:PASSWORD@cluster0.xxxxx.mongodb.net/dr_gopal_clinic`
   (add the database name `dr_gopal_clinic` before any `?`).
5. Put this in `MONGO_URI` (locally first, to test; later in Render).

---

## 3. Cloudinary (free tier, for report uploads)

1. Sign up at cloudinary.com (free plan is enough).
2. Dashboard → copy **Cloud name**, **API Key**, **API Secret**.
3. These go into Render env vars, with `UPLOAD_MODE=cloudinary`.

Why required in production: Render's free-tier disk is wiped on every restart/redeploy, so locally-saved reports would disappear. Cloudinary keeps them.

> Note: Cloudinary URLs are publicly accessible to anyone who has the exact link. Links are only shown inside the JWT-protected admin panel, but for stricter privacy later, switch to Cloudinary's "authenticated" delivery type or serve files through a protected backend route.

---

## 4. Deploy backend on Render

1. Push this project to a GitHub repo.
2. render.com → **New → Web Service** → connect the repo.
3. Settings:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** Free
4. **Environment variables:**
   ```
   MONGO_URI=            (Atlas string from step 2)
   JWT_SECRET=           (long random string)
   CLIENT_URL=           (your Vercel URL, e.g. https://dr-gopal.vercel.app)
   ADMIN_EMAIL=gopalkumarpmt@gmail.com
   ADMIN_PASSWORD=       (strong password, used only by the seed script)
   UPLOAD_MODE=cloudinary
   CLOUDINARY_CLOUD_NAME=
   CLOUDINARY_API_KEY=
   CLOUDINARY_API_SECRET=
   ```
   (Render sets `PORT` automatically — the code already reads it.)
5. Deploy. Your API URL will look like `https://dr-gopal-api.onrender.com`.
   Test it: open `https://YOUR-RENDER-URL/api/health` → should return `{"success":true}`.
6. **Seed the admin user once:** Render dashboard → your service → **Shell** tab → run:
   ```bash
   npm run seed:admin
   ```
   (If the free plan hides the Shell tab, run the seed locally with `MONGO_URI` pointed at Atlas — same result.)

⚠️ Free-tier behaviour: the server **sleeps after ~15 min idle** and takes 30–60 s to wake on the first request. That's normal; the booking form's loading spinner covers it.

---

## 5. Deploy frontend on Vercel

1. vercel.com → **Add New → Project** → import the same repo.
2. Settings:
   - **Root Directory:** `client`
   - Framework preset: **Vite** (auto-detected)
3. **Environment variable:**
   ```
   VITE_API_BASE_URL=https://YOUR-RENDER-URL.onrender.com
   ```
   (no trailing slash)
4. Deploy → you get the shareable link, e.g. `https://dr-gopal.vercel.app`.
5. Go back to **Render** and set `CLIENT_URL` to this exact Vercel URL (CORS), then redeploy the backend.

`client/vercel.json` already contains the SPA rewrite so deep links like `/book-appointment` work on refresh.

---

## 6. Final checks before sharing the link on WhatsApp

- [ ] Book a test appointment (without payment) → appears in admin dashboard
- [ ] Upload a test report → opens from admin panel (Cloudinary URL)
- [ ] Send a contact query → appears in Queries tab
- [ ] Log in to `/admin/login`, change a status, test the double-booking warning
- [ ] Replace `YOUR_UPI_ID@upi` in `client/src/data/doctor.js` with the doctor's real UPI ID
- [ ] Call / WhatsApp buttons open correctly on a phone

## Environment variable summary

| Where   | Variable | Value |
|---------|----------|-------|
| Vercel  | `VITE_API_BASE_URL` | Render backend URL |
| Render  | `MONGO_URI` | Atlas connection string |
| Render  | `JWT_SECRET` | long random string |
| Render  | `CLIENT_URL` | Vercel frontend URL |
| Render  | `ADMIN_EMAIL` / `ADMIN_PASSWORD` | admin login (seed script) |
| Render  | `UPLOAD_MODE` | `cloudinary` |
| Render  | `CLOUDINARY_CLOUD_NAME` / `API_KEY` / `API_SECRET` | from Cloudinary dashboard |
