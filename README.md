# MREAM Website (MetaRefine Engineering AM)

React + Vite frontend, FastAPI backend. Black-and-gold design taken from the MREAM brand.

```
mream/
├── frontend/   React + Vite + Tailwind + Motion  (the website)
└── backend/    FastAPI + SQLAlchemy              (enquiry API + admin)
```

## 1. Tools to install once
- **Node.js 20+** (https://nodejs.org). Check with `node -v`
- **Python 3.11+** (https://python.org). Check with `python --version`
- **VS Code** (optional but recommended)

## 2. Run the backend (Terminal 1)
```bash
cd backend
python -m venv .venv
# Windows:  .venv\Scripts\activate        Mac/Linux:  source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env             # Windows: copy .env.example .env
python -m scripts.create_admin   # creates the admin login (asks for a password)
uvicorn app.main:app --reload --port 8000
```
Open http://127.0.0.1:8000/docs to try the API in your browser.

## 3. Run the frontend (Terminal 2)
```bash
cd frontend
npm install
npm run dev
```
Open http://localhost:5173. Requests to `/api/...` are forwarded to port 8000 automatically.

## 4. Test it
```bash
cd backend && pytest          # 8 backend tests
cd frontend && npm run build  # must finish without errors
```
Submit the form on the Contact page. In development the emails are printed in the backend terminal instead of being sent.
To view saved enquiries: open `/docs`, run **POST /api/auth/login**, click **Authorize**, then run **GET /api/admin/enquiries**.

## 5. Where to edit content
All text, products, capacities and registration numbers live in **`frontend/src/data/site.js`**.
Search the code for `TODO(client)` to find every item that needs client confirmation.

## 6. Production settings (backend `.env`)
- `ENVIRONMENT=production` (hides /docs, refuses the default secret)
- `SECRET_KEY` = long random string
- `DATABASE_URL` = PostgreSQL URL (SQLite is only for development)
- `CORS_ORIGINS` = the real website address, e.g. `https://metarefineam.com`
- `RESEND_API_KEY`, `EMAIL_FROM`, `NOTIFY_EMAIL` for real emails (verify the domain in Resend first)
- `TURNSTILE_SECRET` for the Cloudflare spam check (also add the Turnstile widget to the form)
- Frontend build variable: `VITE_API_URL=https://api.metarefineam.com`

Deploy: frontend on Cloudflare Pages or Netlify (`npm run build`, publish `dist`, redirect all paths to `/index.html`);
backend on Render or Railway (`uvicorn app.main:app --host 0.0.0.0 --port $PORT`).

## 7. Before launch
- Client confirms: manufacturer vs supplier wording, permission to publish GST/Udyam numbers, email mailbox exists, real logo and product photos.
- Product visuals are placeholders. Replace `ProductVisual` with real photos.
- Have the privacy policy reviewed.
# mream
