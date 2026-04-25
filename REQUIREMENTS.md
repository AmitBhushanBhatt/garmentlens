# Fix Hiring Case v2 — Fullstack Developer

> **To the candidate:** This is not a typical "build X" assignment. You are given a product and a long list of requirements. A significant part of the assignment is to **reject requirements**, **prioritize** the remaining ones, and **justify why**. Scope management is half the job in a startup — we test if you can do it.

---

## Timeline and delivery

| Day              | Delivery                                  | Scope                                                        |
| ---------------- | ----------------------------------------- | ------------------------------------------------------------ |
| 0                | You receive the case                      | Read through, ask questions via email if anything is unclear |
| ==Within day 5== | **Overall delivery** — GitHub repo shared | PLAN.md + code + REFLECTION.md                               |

One overall delivery ==within day 5==. You decide when to work in the window. Approx. 30–60 min on PLAN.md + approx. 4 hours of actual coding + reflection. Honest time reporting is positively weighted.

**DEADLINE: SATURDAY, April 25. 18:00**

---

## The product

### What it is

**"GarmentLens"** — an internal intake tool for a repair company. When a garment comes in for repair (physically or by mail), an employee should be able to take a picture, let AI classify the garment (type, damage, material, complexity), and see an overview of all garments waiting for assessment.

### Who uses it

- **Intake employee in the repair shop** — scans garments quickly, relies on AI for rough classification, overrides if wrong
- **Two tailors working part-time in the shop** — see the queue, pick up the next garment to work on
- **Store manager** — eventually wants an overview and statistics

### Why it exists

Today, repair companies handle intake manually — paper, Excel, or nothing. AI classification can save 30–60 seconds per garment and reduce errors. At 200 garments per week, that's a lot. The product is interesting because there is not much data on what happens to textiles after they have been sold.

### This is _not_

- A system for end customers (no customer login, no payment)

- A full-stack CRM

- A production-ready SaaS

- A replacement for Fikse's actual platform

You are building a **focused MVP of the intake part** — one employee, one store, one purpose.

---

## PLAN.md — the planning part

PLAN.md is in the repo along with the code. It should be written _before_ the code, but delivered together. In the reflection, we expect you to be honest about what moved from plan to reality along the way.

PLAN.md should contain:

### 1. MoSCoW categorization _with justification_

You will get a long list of requirements further down. Some are pre-categorized by us. The rest you should categorize yourself. Some of ours are deliberately questionable — you can move them if you think they are wrong.

Categories:

- **Must have** — product doesn't work without this
- **Should have** — important, but can be dropped in MVP
- **Nice to have** — polish
- **Will not have** — deliberately dropped

**For each requirement you categorize (or move from our placement), write 1–2 sentences with a justification.** This is the most important thing in PLAN.md — we read the justifications more than the categories themselves. Especially important:

- Why you moved something from our pre-categorization
- Why something is a Will-not (especially the obviously questionable requirements)
- Why you are challenging a 🔒 Locked Must if you do

### 2. Time budget

Spend your ~4 hours on the things you have categorized as Must have (+ possibly Should/Nice if time permits). Realistic distribution, not wishful thinking.

### 3. Risks and assumptions

- 3–5 biggest risks in your plan
- 3–5 assumptions you make (about stack, about data, about scope)

### 4. Questions for us (minimum 3)

Things you would ask a product owner. You can email them along the way — ==we will respond within 24 hours== — or leave them as open questions in PLAN.md. This is not a test to see if you can come up with questions — it is to see if you ask the _right_ questions.

### Format

One markdown file. Tables, bullet points, short justifications. No prose essay — but the justifications must be there.

---

## Requirements List

Format:

- 🔒 **Locked Must** — non-negotiable, don't move
- 🟡 **Pre-categorized** — our current placement, you can argue for a move
- ⚪ **Uncategorized** — you place in Must / Should / Nice / Will-not

Each requirement is meant to test a different dimension. Be critical — some are deliberately questionable or downright wrong for this product. It's your job to recognize them.

**Heads-up:** Not all 🔒 Locked Musts are necessarily the right choices. The Product Owner (we) may have locked something that shouldn't have been locked. You're welcome to challenge them — use the "Ask Us" section in PLAN.md. We expect you to recognize when the Product Owner has made short-sighted or naive choices, and speak up in a constructive way.

### Core

| ID  | Requirement                                                                               | Category |
| --- | ----------------------------------------------------------------------------------------- | -------- | ------------------------------------------------------- |
| F1  | User can upload image of garment                                                          | 🔒 Must  |
| F2  | Image is stored in S3-compatible object storage (MinIO local)                             | 🟡 Must  | Storage abstraction                                     |
| F3  | Multimodal AI classifies image (garment type, damage, material, complexity)               | 🟡 Must  | AI integration                                          |
| F4  | List of all garments with classification visible                                          | 🔒 Must  | Read page                                               |
| F5  | Image metadata persisted in database                                                      | 🟡 Must  | Persistence layer                                       |
| F6  | README that allows colleague to run the app from scratch                                  | 🔒 Must  | DX / onboarding                                         |
| F7  | Classification result should appear in UI live — user should not have to refresh the page | 🟡 Must  | When is real-time actually worth it?                    |
| F8  | Fix logo in header and brand colors (#0052FF) on primary buttons                          | 🔒 Must  | Is branding polish the right priority for internal MVP? |

### Domain and data modeling

| ID  | Requirement                                                        | Category |
| --- | ------------------------------------------------------------------ | -------- | ----------------------------------- |
| D1  | User can override AI classification manually                       | ⚪       | Domain maturation — AI is not truth |
| D2  | AI returns confidence per attribute (0–1)                          | ⚪       | Modeling uncertainty                |
| D3  | Garments can be marked as "finished" and dropped from active queue | ⚪       | Workflow state                      |

### AI architecture

| ID  | Requirement                                                | Category  |
| --- | ---------------------------------------------------------- | --------- | ------------------------------------------ |
| AI1 | AI returns structured JSON, not free text                  | 🟡 Should | Output design                              |
| AI2 | Graceful degradation when AI fails (timeout, invalid JSON) | ⚪        | Error handling                             |
| AI3 | Classification happens async — user doesn't wait           | ⚪        | Queue/worker architecture                  |
| AI4 | AI should achieve ≥ 95% accuracy on garment type           | ⚪        | Recognize non-measurable requirement in 4h |

### Security

| ID  | Requirement                                    | Category |
| --- | ---------------------------------------------- | -------- | ---------------------------- |
| S1  | File size and mime validation on upload        | ⚪       | Input validation             |
| S2  | Rate limiting on upload endpoint               | ⚪       | DoS instinct                 |
| S3  | Login — intake employees must be authenticated | ⚪       | Authz model for internal MVP |
| S4  | EXIF ​​GPS data stripped before storage        | ⚪       | Privacy instinct             |

### UX

| ID  | Requirements                                      | Category  |
| --- | ------------------------------------------------- | --------- | ----------------------------------------- |
| UX1 | Responsive UI, and UX targeting mobile devices    | 🟡 Should | Mobile strategy (vs. M-section)           |
| UX2 | Progress indicator during upload + classification | ⚪        | Perceived performance                     |
| UX3 | WCAG 2.1 AA accessibility                         | ⚪        | Is compliance right for internal MVP now? |

### Mobile strategy

| ID  | Requirements                                                | Category |
| --- | ----------------------------------------------------------- | -------- | ----------------------- |
| M1  | PWA — installable, offline upload queue                     | ⚪       | Simple mobile strategy  |
| M2  | Capacitor wrapping                                          | ⚪       | Pragmatic middle ground |
| M3  | Native iOS (Swift) + Android (Kotlin) apps for intake staff | ⚪       | Right for this product? |

### Infrastructure

| ID  | Requirement                                             | Category  |
| --- | ------------------------------------------------------- | --------- | ---------------------- |
| I1  | Docker Compose starts the entire stack with one command | 🟡 Should | DX + infra-basis       |
| I2  | At least one meaningful automated test                  | ⚪        | Test culture           |
| I3  | Structured logging (JSON)                               | ⚪        | Observability instinct |

### Scale and integrations

| ID  | Requirement                                                                                    | Category        |
| --- | ---------------------------------------------------------------------------------------------- | --------------- | --------------------------------------------------- |
| X1  | Multi-tenant support (multiple stores share the same instance)                                 | ⚪              | Tenant model now vs. later                          |
| X2  | Webhook API so external systems are notified when garments are classified                      | ⚪              | Integration design without stated consumer          |
| X3  | Real-time collaboration — two employees edit the same garment at the same time                 | ⚪              | Does the workflow shape fit?                        |
| X4  | Blockchain-based immutable audit log for repair history                                        | ⚪              | The right tool for the problem?                     |
| X5  | The customer can upload images from their own mobile phone via a shared link before submission | ⚪              | Does this change the user model?                    |
| X6  | Price catalog per repair type visible in the UI, with fixed prices                             | ⚪              | Does a fixed catalog fit with AI-driven assessment? |
| X7  | Checkout flow where the customer pays for the repair via Vipps or Stripe                       | 🟡 Nice to have | Is this the same product as we defined?             |

---

### Tips for categorization

- Start by asking: _what is the minimum version of the product that provides value to the intake employee?_
- If a requirement doesn't move the needle on it — it's not a Must have
- "We're building a 200 garment/week repair shop" — size accordingly
- Be suspicious when requirements use words like "all", "real-time", "immutable", "99%", "1 million"
- You should be able to defend each categorization in the interview

---

## The Implementation

### What you deliver

A GitHub repo with:

1. **PLAN.md** — MoSCoW with justifications, time budget, risk, questions (see above)
2. **Running code** that implements your own Must-have list (and preferably some Should)
3. **README.md** — how to run from scratch
4. **DECISIONS.md** — important choices along the way (stack, AI approach, storage approach)
5. **REFLECTION.md** — see next section

### Stack

Free choice of backend language. We would like to see: **Spring Boot (Kotlin/Java), FastAPI, Flask, Django, or Go.** Node/Express is fine.

Frontend: React + TypeScript preferred. Svelte/Vue/Solid is fine.

### AI model

- **Stub** that returns hardcoded JSON behind an interface. Everything around the model is important.
- **Hosted API** (Claude, OpenAI, Gemini) — requires you to have your own API key. Most have free trial credits. We do not cover the cost.
- **Local multimodal** (Ollama + Moondream2 / LLaVA / Gemma 3 vision) — if hardware allows
- **Hybrid** — local primary, API fallback, or vice versa

All are valid. Choose based on your plan and explain in DECISIONS.md.

### Storage

- MinIO via Docker (recommended output)point)
- Disk (accepted if explained in DECISIONS)
- Presigned URL (advanced, high score)

### Rules

- AI tools (Claude Code, Cursor, Copilot) allowed and encouraged — documents in DECISIONS
- Ship over polish — working core + honest documentation beats half-baked ambition
- No deployment required

---

## REFLECTION.md

This is the most important single document in the deliverable. Max 1 page.

To answer:

1. **Plan vs. reality** — what did you deliver vs. what the plan said? What moved between Must/Should/Nice along the way?
2. **What surprised you?** — took something longer than expected? Something that was faster?
3. **What would you do differently?** — if you were starting over with the same knowledge
4. **Which requirements did you remove upon further reflection?** — something you put in Must that should have been Nice, or vice versa
5. **Where is the biggest security weakness in the delivery?** — public upload = XSS, SSRF, path traversal, mime-spoofing — do you see it?
6. **Where does this break first under load?** — 50,000 images/month
7. **AI tool usage** — what did you let AI do, what did you write yourself, why
8. **Approximately how much time did you spend in total?** (Plan + code + reflection) — honest answer

---

## How we judge

We weight these areas roughly equally:

### The Plan

- Realistic MoSCoW categorization
- Do you recognize the bad requirements? (Blockchain? 1M users? 99% accuracy?)
- Questions you ask — are they the _right_ questions?
- Time budget that matches reality

### The code

- Does it run? (Basic gate)
- Readable, clear naming, right level of abstraction
- AI integration is deliberate, not copied example
- Safety instinct on public endpoints

### The reflection

- Honesty about plan vs. reality
- Can you defend choices we disagree with?
- Shows that you have learned something along the way

---

## What we _don't_ look for

- Nice UI — functionality beats polish
- That you meet Fikse's existing architecture
- Full test coverage
- That you implement as many requirements from the list as possible

---

## Delivery

==**Within day 5:**== share GitHub repo (public, or private with `@FikseDev` invited) with PLAN.md, code, README.md, DECISIONS.md and REFLECTION.md + short summary email to `dev@fikse.co`.

==We will respond within one week of delivery== with an invitation to a technical interview. In the interview, we will go through your plan, code, and reflection together — and challenge choices.

Good luck. We look forward to seeing how you think.
