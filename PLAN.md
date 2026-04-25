# PLAN.md — GarmentLens MVP

## 1. MoSCoW Categorization

### 🔴 Must Have

| ID  | Krav                | Begrunnelse                                             |
| --- | ------------------- | ------------------------------------------------------- |
| F1  | Upload bilde        | Kjernefunksjon — uten dette finnes ikke produktet       |
| F4  | Liste over plagg    | Nødvendig for at brukeren skal se resultatene           |
| F6  | README              | Kritisk for at løsningen kan kjøres av andre            |
| F3  | AI klassifisering   | Produktets kjerneverdi — men implementeres som stub/API |
| F5  | Persist metadata    | Uten lagring finnes ingen historikk eller liste         |
| F2  | Lagring av bilde    | Kreves for å vise og prosessere plagg                   |
| D1  | Manuell overstyring | AI vil være feil — dette er kritisk i praksis           |
| AI1 | Strukturert JSON    | Forenkler parsing og reduserer kompleksitet             |

#### ⚠️ Utfordrer følgende “Must”

- **F7 (live oppdatering)**
  Flyttes til _Should_: polling gir tilstrekkelig UX for MVP og er mye enklere å implementere innen tidsrammen.

- **F8 (branding)**
  Flyttes til _Nice_: UI branding gir ingen verdi for intern MVP og bør ikke prioriteres over funksjonalitet.

---

### 🟡 Should Have

| ID  | Krav                 | Begrunnelse                                  |
| --- | -------------------- | -------------------------------------------- |
| F7  | Live oppdatering     | Nyttig, men polling er tilstrekkelig for MVP |
| AI2 | Graceful AI failure  | Viktig for robusthet — API kan feile         |
| AI3 | Async klassifisering | For bedre UX, men kan simuleres enkelt       |
| UX2 | Progress indikator   | Forbedrer brukeropplevelse med lav kostnad   |
| I1  | Docker Compose       | For enklere oppsett, men ikke kritisk        |

---

### 🟢 Nice to Have

| ID  | Krav          | Begrunnelse                             |
| --- | ------------- | --------------------------------------- |
| F8  | Branding      | Lav verdi for intern MVP                |
| UX1 | Responsivt UI | Ikke kritisk — brukeren er intern       |
| I2  | Test          | Bra praksis, men ikke kritisk i 4 timer |
| I3  | Logging       | Nyttig, men ikke nødvendig for MVP      |

---

### ⚫ Will Not Have

| ID  | Krav                    | Begrunnelse                                      |
| --- | ----------------------- | ------------------------------------------------ |
| AI4 | 95% nøyaktighet         | Ikke målbart eller realistisk i denne konteksten |
| S2  | Rate limiting           | Overkill for intern MVP                          |
| S3  | Auth                    | Antas intern bruk — kan legges til senere        |
| UX3 | WCAG compliance         | Ikke prioritert for intern prototype             |
| M1  | PWA                     | For stort scope                                  |
| M2  | Capacitor               | Ikke nødvendig                                   |
| M3  | Native apps             | Feil nivå av investering                         |
| X1  | Multi-tenant            | Premature scaling                                |
| X2  | Webhooks                | Ingen definert konsument                         |
| X3  | Real-time collaboration | Passer ikke workflow                             |
| X4  | Blockchain              | Ikke relevant for problemet                      |
| X5  | Kundeopplasting         | Endrer produktdefinisjonen                       |
| X6  | Priskatalog             | Ikke del av kjerneproblem                        |
| X7  | Checkout                | Utenfor scope                                    |

---

## 2. Tidsbudsjett (≈ 4 timer)

| Oppgave                   | Tid    |
| ------------------------- | ------ |
| Setup (repo, struktur)    | 20 min |
| Backend (API, DB, upload) | 90 min |
| AI-integrasjon (stub/API) | 30 min |
| Frontend (upload + liste) | 90 min |
| Integrasjon + testing     | 30 min |
| README + docs             | 20 min |

---

## 3. Risikoer

1. **AI-integrasjon tar lengre tid enn forventet**
   → Mitigasjon: starte med stub

2. **Filopplasting og lagring kan bli komplisert**
   → Mitigasjon: bruke lokal disk først

3. **Tidspress fører til halvferdig frontend**
   → Fokusere på enkel UI

4. **Sanntid (F7) øker kompleksitet betydelig**
   → Nedprioritert til polling

---

## 4. Antakelser

1. Kun én bruker / én butikk
2. Lav trafikk (≈200 plagg/uke)
3. AI trenger ikke være nøyaktig — kun demonstrasjon
4. Lokal lagring er tilstrekkelig for MVP
5. Ingen krav til sikker produksjonssetting

---

## 5. Spørsmål til produkteier

1. Hvor kritisk er sanntidsoppdatering vs. enkel polling?
2. Hva er forventet responstid på AI-klassifisering?
3. Skal systemet brukes på mobil i praksis, eller desktop?
4. Hvor viktig er korrekt klassifisering vs. hastighet?
5. Er autentisering nødvendig i første versjon?

---

## 6. Teknisk tilnærming

### Backend

- FastAPI / Node (Express)
- Enkel REST API

### Frontend

- React + TypeScript
- Enkel UI: upload + liste

### Storage

- Lokal disk (begrunnet i DECISIONS.md)

### Database

- SQLite

### AI

- Stub som returnerer strukturert JSON
- Kan byttes til API senere

---

## 7. MVP-definisjon

Et fungerende system hvor en bruker kan:

1. Laste opp bilde
2. Få automatisk klassifisering (stub)
3. Se plagg i en liste
4. Overstyre klassifisering

Alt utover dette anses som ikke nødvendig for å validere produktet.

---
