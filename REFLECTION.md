# REFLECTION.md

## 1. Plan vs. Reality

The implementation largely followed the original PLAN.md, with a strong focus on delivering a complete end-to-end flow within the time constraint.

**Delivered:**

- Image upload
- Local storage
- AI classification (stub)
- Persistence (in-memory)
- List view
- Manual override

**Changes from plan:**

- Initially considered adding graceful AI failure handling (AI2), but deprioritized due to time constraints.
- Polling replaced real-time updates as planned, with no attempt to implement WebSockets.

Overall, the scope remained disciplined, and no major features outside the Must-have category were added.

---

## 2. What Surprised Me

- **Frontend integration took slightly longer than expected**, particularly ensuring smooth data flow and refresh after upload/override.
- The **backend was faster to implement** than anticipated due to the simplicity of the chosen architecture.
- Even a simple feature like file upload has multiple hidden concerns (validation, storage, serving files).

---

## 3. What I Would Do Differently

If starting again:

- I would **define API contracts more explicitly upfront**, especially for the override flow.
- I would **add basic error handling earlier**, instead of as a final step.
- I might **introduce a lightweight persistent database (SQLite)** instead of in-memory storage, as it adds little complexity but improves realism.

---

## 4. Requirements Reconsidered

- **F7 (real-time updates)** was correctly deprioritized — polling proved sufficient and much simpler.
- **F8 (branding)** was unnecessary for an internal MVP and was correctly ignored.
- **AI4 (95% accuracy)** is not actionable within this scope and does not belong in an MVP.

One insight is that several requirements were intentionally misleading, and recognizing them was key to staying within scope.

---

## 5. Biggest Security Weakness

The largest risk is the **file upload endpoint**:

- Potential issues:
  - MIME-type spoofing
  - Malicious file uploads
  - Lack of deep content validation

Current mitigation is basic (file type + size check), but a production system would require:

- Content inspection
- Virus scanning
- Safer file handling and storage isolation

---

## 6. Scaling Limitations

The system would break first at:

1. **In-memory database**
   - Data loss on restart
   - No concurrency safety

2. **Synchronous AI processing**
   - Upload latency increases with load

3. **Local file storage**
   - Not scalable across instances

At ~50,000 images/month, a production system would need:

- Object storage (S3/MinIO)
- Background job queue
- Persistent database

---

## 7. AI Tool Usage

AI tools were used for:

- Generating boilerplate code
- Structuring components

Manual work focused on:

- Architecture decisions
- Scope definition
- API design

AI accelerated implementation, but all key decisions were made manually.

---

## 8. Time Spent

Approximate breakdown:

- Planning (PLAN.md): ~45 minutes
- Implementation (backend + frontend): ~3.5 hours
- Documentation (README, DECISIONS, REFLECTION): ~1 hour

**Total: ~5–6 hours**

---

## Final Thought

The most important takeaway from this exercise was that **scope management is more critical than technical complexity**.

A simple, well-scoped system that works end-to-end is more valuable than a partially implemented ambitious design.

---
