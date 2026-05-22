# 📚 LibriSanTomaso

Piattaforma open source per la compravendita di libri scolastici usati tra gli studenti del **Liceo San Tomaso**.

Supporta i due indirizzi:
- 🔵 **Liceo delle Scienze Umane (LSU)**
- 🟣 **Liceo delle Scienze Umane — Opzione Economico Sociale (LES)**

---

## Funzionalità

- Sfoglia annunci con filtri per indirizzo, anno, materia e condizione
- Ricerca testuale su titolo, autore e materia
- Pubblica un annuncio con PIN di gestione
- Contatta il venditore direttamente (email / telefono)
- Segna il libro come venduto o elimina l'annuncio tramite PIN
- Design completamente responsive: smartphone, tablet e desktop

## Stack tecnologico

| Layer | Tecnologie |
|-------|-----------|
| Frontend | React 18, Vite, React Router, Tailwind CSS, Axios |
| Backend  | Node.js, Express, bcryptjs |
| Database | Supabase (PostgreSQL hosted) |
| Deploy   | Render.com (gratuito) |

---

## Avvio locale

### Prerequisiti
- Node.js 18+
- Account Supabase (gratuito su [supabase.com](https://supabase.com))

### 1. Crea il database Supabase

1. Vai su [supabase.com](https://supabase.com) → **New project**
2. Apri **Database → SQL Editor → New query**
3. Incolla il contenuto di `supabase-schema.sql` e clicca **Run**

### 2. Configura le variabili d'ambiente

```bash
# Backend
cp backend/.env.example backend/.env
# Modifica backend/.env con i tuoi valori Supabase
```

Trovi `SUPABASE_URL` e `SUPABASE_SERVICE_KEY` in:
**Supabase Dashboard → Settings → API**

### 3. Avvia i server

```bash
# Backend (porta 3001)
cd backend
npm install
npm run dev

# Frontend (porta 5173) — nuovo terminale
cd frontend
npm install
npm run dev
```

L'app è disponibile su → **http://localhost:5173**

---

## 🚀 Deploy su Render.com (gratuito)

### Step 1 — Pubblica il codice su GitHub
```bash
git init
git add .
git commit -m "first commit"
gh repo create libri-san-tomaso --public --push
```

### Step 2 — Connetti Render

1. Vai su [render.com](https://render.com) → **New → Blueprint**
2. Collega il tuo repository GitHub
3. Render legge `render.yaml` e crea automaticamente **backend** e **frontend**

### Step 3 — Aggiungi le variabili d'ambiente su Render

**Per il backend** (`librisantomaso-backend`):
| Variabile | Valore |
|-----------|--------|
| `SUPABASE_URL` | `https://xxxx.supabase.co` |
| `SUPABASE_SERVICE_KEY` | `eyJ...` (service role key) |

**Per il frontend** (`librisantomaso-frontend`):
| Variabile | Valore |
|-----------|--------|
| `VITE_API_URL` | `https://librisantomaso-backend.onrender.com` |

> **Nota:** dopo aver impostato `VITE_API_URL`, triggera un nuovo deploy del frontend da Render dashboard.

### Step 4 — Verifica

- Frontend: `https://librisantomaso-frontend.onrender.com`
- Backend:  `https://librisantomaso-backend.onrender.com/api/stats`

---

## API

| Metodo | Endpoint | Descrizione |
|--------|----------|-------------|
| GET    | `/api/books`           | Lista annunci (filtri via query string) |
| GET    | `/api/books/:id`       | Singolo annuncio |
| POST   | `/api/books`           | Crea annuncio |
| PATCH  | `/api/books/:id/sold`  | Segna come venduto (richiede PIN) |
| DELETE | `/api/books/:id`       | Elimina annuncio (richiede PIN) |
| GET    | `/api/stats`           | Statistiche rapide |

---

## Licenza

MIT — Progetto open source per la comunità scolastica.
