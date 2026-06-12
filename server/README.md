# Dr. Gopal — Backend API

Node.js + Express + MongoDB (Mongoose) backend for the Dr. Gopal doctor
appointment website. Built to run for free on **Render** (web service) +
**MongoDB Atlas** (free cluster), or fully locally.

## Local setup

```bash
cd server
cp .env.example .env   # then edit values — especially JWT_SECRET and ADMIN_PASSWORD
npm install
npm run seed:admin      # creates the admin user with a bcrypt-hashed password
npm run dev              # http://localhost:5000
```

Requires MongoDB running locally (`mongodb://127.0.0.1:27017`) or a MongoDB
Atlas free-tier connection string in `MONGO_URI`.

## Environment variables (`.env`)

| Variable | Description |
| --- | --- |
| `PORT` | Port the API listens on (default `5000`) |
| `MONGO_URI` | MongoDB connection string (local or Atlas) |
| `JWT_SECRET` | Long random string used to sign admin JWTs |
| `CLIENT_URL` | Frontend origin, used for CORS (e.g. `http://localhost:5173`) |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | Used only by `npm run seed:admin` to create the admin account |
| `UPLOAD_MODE` | `local` (saves to `server/uploads`) or `cloudinary` |
| `CLOUDINARY_CLOUD_NAME` / `CLOUDINARY_API_KEY` / `CLOUDINARY_API_SECRET` | Required when `UPLOAD_MODE=cloudinary` |

## Seeding the admin user

```bash
npm run seed:admin
```

Reads `ADMIN_EMAIL` and `ADMIN_PASSWORD` from `.env`, hashes the password with
bcrypt and upserts the admin document. The plaintext password is never stored
or compared — `POST /api/admin/login` compares against the bcrypt hash.

## Running

```bash
npm run dev    # nodemon, auto-restart
npm start      # plain node, for production
```

## API endpoints

All responses use the shape:

```json
{ "success": true, "message": "...", "data": { } }
```

### Appointments

| Method | Route | Auth | Description |
| --- | --- | --- | --- |
| POST | `/api/appointments` | Public | Book an appointment (multipart form, optional `report` file). Works without payment. |
| GET | `/api/appointments` | Admin | List appointments. Query: `search`, `status`, `appointmentType`, `preferredDate`, `page`, `limit` |
| GET | `/api/appointments/:id` | Admin | Get a single appointment |
| PATCH | `/api/appointments/:id/status` | Admin | Update status. Body: `{ status, override }`. Confirming a clashing slot returns `409` unless `override: true` |
| DELETE | `/api/appointments/:id` | Admin | Delete an appointment |

Appointment fields: `appointmentId` (auto), `patientName`, `age`, `gender`,
`phone`, `email`, `symptoms`, `appointmentType` (`Clinic Visit` / `Phone Call`
/ `Report Review`), `preferredDate`, `preferredTime`, `paymentOption`
(`Book Without Payment` / `Pay ₹100 via UPI`), `paymentStatus`
(`unpaid` / `optional-paid` / `not-required`), `reportFile`, `status`
(`Pending` / `Confirmed` / `Completed` / `Cancelled`), `createdAt`.

### Reports

| Method | Route | Auth | Description |
| --- | --- | --- | --- |
| POST | `/api/reports` | Public | Upload a standalone report (PDF/JPG/JPEG/PNG, max 5 MB) |
| GET | `/api/reports` | Admin | List uploaded reports |
| PATCH | `/api/reports/:id/status` | Admin | Toggle `Pending Review` / `Reviewed` |

### Contact queries

| Method | Route | Auth | Description |
| --- | --- | --- | --- |
| POST | `/api/contact` | Public | Submit a contact query |
| GET | `/api/contact` | Admin | List contact queries |
| DELETE | `/api/contact/:id` | Admin | Delete a contact query |

### Admin

| Method | Route | Auth | Description |
| --- | --- | --- | --- |
| POST | `/api/admin/login` | Public | `{ email, password }` → `{ token, admin }` |
| GET | `/api/admin/me` | Admin | Returns the logged-in admin profile |
| GET | `/api/admin/dashboard` | Admin | Dashboard summary (see below) |

`GET /api/admin/dashboard` returns: `totalAppointments`, `todayAppointments`,
`pendingAppointments`, `confirmedAppointments`, `completedAppointments`,
`cancelledAppointments`, `reportReviewRequests`, `totalContactQueries`.

### Misc

- `GET /api/health` — uptime check, no auth.

## Security & spam protection

- `helmet` for HTTP security headers
- `express-mongo-sanitize` to strip `$`/`.` operators from input
- `express-rate-limit`: general API limiter, a stricter limiter on public
  forms (appointments/contact/reports), and a login limiter
- Honeypot `website` field on public forms — bots that fill it get a fake
  success response
- Indian 10-digit mobile validation (`^[6-9]\d{9}$`) on all phone fields
- `validator`-based input cleaning/validation on every public endpoint
- CORS restricted to `CLIENT_URL`
- JWT-protected admin routes, bcrypt-hashed admin password

## File uploads

- `UPLOAD_MODE=local` (default): files are saved to `server/uploads` and
  served at `/uploads/<filename>`. Fine for local testing — **Render's free
  disk is ephemeral**, so files will be lost on redeploy/restart.
- `UPLOAD_MODE=cloudinary`: files are streamed to Cloudinary and the
  `secure_url` is stored instead. Set `CLOUDINARY_CLOUD_NAME`,
  `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`.
- Allowed types: PDF, JPG, JPEG, PNG. Max size: 5 MB.

## Deploying to Render (free tier)

1. Push this repo to GitHub.
2. On Render, create a **Web Service** pointing at the `server/` directory.
   - Build command: `npm install`
   - Start command: `npm start`
3. Add environment variables from `.env.example` in the Render dashboard —
   use your MongoDB Atlas connection string for `MONGO_URI`, set
   `CLIENT_URL` to your deployed frontend URL, and set `UPLOAD_MODE=cloudinary`
   with Cloudinary credentials (Render's disk is ephemeral).
4. After the first deploy, run `npm run seed:admin` once (Render Shell or a
   one-off job) to create the admin account.
5. Point the frontend's `VITE_API_BASE_URL` at the Render service URL.
