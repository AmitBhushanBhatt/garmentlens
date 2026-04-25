# GarmentLens

Internal intake tool for a garment repair shop. Upload a garment image, auto-classify it with AI, and manage the intake queue with manual overrides.

---

## Quick Start

### Prerequisites
- Node.js ≥ 18

### 1 — Backend

```bash
cd backend
npm install
npm run dev        # starts on http://localhost:3001
```

### 2 — Frontend

```bash
cd frontend
npm install
npm run dev        # starts on http://localhost:5173
```

Open **http://localhost:5173** in your browser.

---

## Architecture

```
garmentlens/
├── backend/
│   ├── index.js              # Express app, static file serving
│   ├── routes/garments.js    # POST /upload, GET /garments, PATCH /garments/:id
│   ├── services/classifier.js# AI stub (swap for real model here)
│   ├── middleware/upload.js  # Multer config (type + size validation)
│   ├── db/store.js           # In-memory array (replace with DB to persist)
│   └── uploads/              # Saved image files
└── frontend/
    └── src/
        ├── api/
        │   ├── garments.ts   # Typed fetch wrappers
        │   └── useGarments.ts# Polling hook (3 s interval)
        └── components/
            ├── UploadZone.tsx # Drag-and-drop / click-to-upload
            ├── GarmentCard.tsx# Card with inline classification editor
            └── GarmentList.tsx# Renders all cards
```

### Key design decisions

| Decision | Rationale |
|---|---|
| In-memory store | Zero setup; swap `db/store.js` for SQLite/Postgres to persist across restarts |
| AI stub | Returns deterministic JSON; replace `classify()` body with a real API call |
| Polling every 3 s | Simpler than WebSockets for this scale; no extra infrastructure needed |
| Vite proxy | Frontend dev server proxies `/upload`, `/garments`, `/uploads` to the backend, avoiding CORS issues in development |

---

## API Reference

| Method | Path | Description |
|---|---|---|
| `POST` | `/upload` | Upload image (`multipart/form-data`, field `image`) |
| `GET` | `/garments` | List all garments, newest first |
| `PATCH` | `/garments/:id` | Override `type`, `damage`, `material`, `complexity` |

Image files are served statically at `/uploads/<filename>`.
