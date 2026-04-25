# DECISIONS.md

## Overview

This document explains key technical and product decisions made during the implementation of the GarmentLens MVP.

The primary goal was to **maximize learning and value within ~4 hours**, not to build a production-ready system.

---

## 1. Scope First, Technology Second

### Decision

Defined a strict MVP scope before choosing tools or writing code.

### Why

The problem intentionally includes **over-scoped and misleading requirements**.
Without aggressive scoping, it is impossible to deliver a complete, working system within the time constraint.

### Tradeoff

- Pros: Delivered a complete, working product
- Cons: Several “nice” features excluded

### Alternatives considered

- Attempting broader implementation → rejected due to time risk

---

## 2. Node + Express Backend

### Decision

Used **Node.js with Express** for the backend.

### Why

- Fast to scaffold and iterate
- Minimal boilerplate
- Good fit for simple REST API

### Tradeoff

- Not as structured as frameworks like NestJS or Spring Boot
- Less built-in abstraction

### Why not something else?

- Spring Boot / Django → too heavy for 4-hour scope
- NestJS → better structure, but slower initial setup

---

## 3. In-Memory Database

### Decision

Used an in-memory array instead of a real database.

### Why

- Eliminates setup time
- Sufficient for demonstrating data flow
- Keeps focus on core functionality

### Tradeoff

- Data resets on restart
- Not scalable

### Why this is acceptable

The goal is to validate **workflow**, not persistence strategy.

---

## 4. Local File Storage Instead of S3/MinIO

### Decision

Store uploaded images on local disk.

### Why

- Faster to implement than object storage
- Avoids Docker/config complexity
- Still demonstrates file handling

### Tradeoff

- Not production-ready
- No scalability or redundancy

### Design note

Storage is abstracted via `storageService`, allowing easy migration to:

- S3
- MinIO
- Cloud storage

---

## 5. AI Classification as a Stub

### Decision

Implemented AI classification as a stub returning static JSON.

### Why

- The case explicitly allows this
- Focus is on **integration design**, not model accuracy
- Avoids API cost, latency, and failure complexity

### Tradeoff

- No real intelligence

### Upgrade path

- Replace with OpenAI / Gemini / local multimodal model
- Add confidence scores and error handling

---

## 6. Synchronous Processing (No Queue)

### Decision

AI classification runs synchronously during upload.

### Why

- Simpler mental model
- Avoids queue/worker complexity
- Acceptable for low throughput (~200 items/week)

### Tradeoff

- Slower request response
- Not scalable under load

### Alternative

- Async queue (BullMQ, RabbitMQ) → rejected due to scope

---

## 7. Polling Instead of Real-Time (F7)

### Decision

Replaced real-time updates with **polling every 3 seconds**.

### Why

- Real-time (WebSockets/SSE) adds significant complexity
- Polling is sufficient for low-frequency updates
- Faster to implement and debug

### Tradeoff

- Slightly less efficient
- Minor delay in UI updates

### Key insight

Real-time is often **overused without real user need**.

---

## 8. No Authentication

### Decision

Skipped authentication entirely.

### Why

- System is defined as internal tool
- Auth adds disproportionate complexity for MVP
- Does not contribute to core workflow

### Tradeoff

- No access control

### Future direction

- Add simple auth (JWT / session-based)

---

## 9. Minimal Frontend Architecture

### Decision

Used simple React structure without global state management.

### Why

- State complexity is low
- Avoids unnecessary abstractions (Redux, Zustand)
- Faster development

### Tradeoff

- Less scalable UI structure

---

## 10. Manual Override as Must-Have

### Decision

Included manual override despite time constraints.

### Why

- AI is inherently unreliable
- Real-world workflows require human correction
- High product value vs. low implementation cost

### Insight

This feature is more valuable than many “advanced” requirements.

---

## 11. Input Validation

### Decision

Added file type and size validation.

### Why

- Public upload endpoints are high-risk
- Minimal effort, high impact

### Tradeoff

- Basic validation only (not exhaustive)

---

## 12. What Was Explicitly NOT Built

The following were intentionally excluded:

- Real-time collaboration
- Multi-tenant architecture
- Blockchain audit logs
- Mobile apps (PWA/native)
- Payments / checkout
- 95% AI accuracy requirement

### Why

These are either:

- Misaligned with MVP goals
- Premature optimization
- Unrealistic within constraints

---

## 13. AI Tool Usage

### Decision

Used AI assistance for:

- Boilerplate generation
- Structuring components

### Wrote manually:

- Architecture decisions
- API design
- Scope definition

### Why

AI accelerates implementation, but **does not replace decision-making**.

---

## 14. What I Would Do Next (If More Time)

1. Replace in-memory DB with PostgreSQL
2. Add async job queue for classification
3. Integrate real AI model
4. Improve error handling and retries
5. Add authentication
6. Enhance UI/UX

---

## Final Reflection

The most important decision was **not what to build, but what to leave out**.

This implementation prioritizes:

- End-to-end functionality
- Clear architecture
- Realistic tradeoffs

over completeness or technical sophistication.

---
