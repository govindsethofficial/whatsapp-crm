## Pulse CRM

Full-stack WhatsApp CRM with contact ingestion, tagging, follow-up planning, bulk text/PDF sending, and dashboard analytics.

### Tech Stack
- React 19 + Vite + Tailwind CSS + React Router
- Node.js 20 + Express 5 + MongoDB (Mongoose)
- JWT auth, Multer uploads, P-Queue based rate-limited WhatsApp client

### Getting Started
1. **Install dependencies**
   ```bash
   cd client && npm install
   cd ../server && npm install
   ```
2. **Environment variables**
   - Copy `env.example` to two files:
     - `server/.env` and `client/.env` (or use a root `.env`).
   - Fill in:
     - `WHATSAPP_API_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_BUSINESS_ACCOUNT_ID`
     - `MONGO_URI`, `JWT_SECRET`, `PORT`
     - `VITE_API_URL` (usually `http://localhost:5000/api`)
3. **Run dev servers**
   ```bash
   # Terminal 1
   cd server
   npm run dev

   # Terminal 2
   cd client
   npm run dev
   ```
   - API available on `http://localhost:5000`
   - Vite app on `http://localhost:5173`

### Default Credentials
- Seeded admin: `admin@crm.local / Admin@123`
  - Created automatically on API boot if no admin exists.

### Key Features
- CSV + manual contact import (50-300 numbers batch)
- Tag management and follow-up scheduling with notes
- Bulk WhatsApp text and PDF sending with queue + progress tracking
- Dashboard metrics for contacts, messages, PDFs, upcoming follow-ups
- Conversation log with pagination & date filtering

### API Overview
| Endpoint | Description |
| --- | --- |
| `POST /api/auth/login` | Login, returns JWT |
| `POST /api/contacts/upload` | Upload CSV or manual contacts |
| `GET /api/contacts` | List contacts with pagination/search/tag filter |
| `PUT /api/contacts/:id/tags` | Update tags |
| `PUT /api/contacts/:id/followup` | Update follow-up date/status/notes |
| `POST /api/whatsapp/send-text` | Queue bulk WhatsApp text |
| `POST /api/whatsapp/send-pdf` | Queue bulk PDF send |
| `GET /api/whatsapp/logs` | Message log |
| `GET /api/dashboard/stats` | Dashboard KPIs |

Import `postman_collection.json` for ready-to-use requests.

### Deployment Notes
#### Backend (Render)
1. Create a Render Web Service connected to this repo, root `/server`.
2. Set build command `npm install` and start command `npm start`.
3. Configure environment variables from `env.example`.
4. Ensure MongoDB is accessible (Render Mongo service or Atlas).

#### Frontend (Vercel)
1. Create Vercel project pointing to `/client`.
2. Build command `npm run build`, output `dist`.
3. Add env variable `VITE_API_URL` pointing to your Render API (e.g. `https://your-api.onrender.com/api`).

### WhatsApp Cloud API
- Requires a Meta app configured with phone number + business account ID.
- Tokens expire; use long-lived tokens in production.
- Rate limits handled via `p-queue` (80 requests/minute default) – adjust in `src/services/whatsappService.js`.
- All send attempts logged to Mongo via `MessageLog`.

### Testing & Linting
- Frontend: `npm run lint` (ESLint) inside `client`.
- Backend: use your preferred linter or run integration tests via Postman.

### Future Enhancements
- Webhooks for delivery receipts
- Template management UI
- Assignment workflows per agent
- Push notifications / email reminders for follow-ups

