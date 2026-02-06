# HirePulse AI

Production-ready scaffold for a dual-dashboard talent platform with student and recruiter workflows.

## Highlights
- Next.js App Router + TypeScript + TailwindCSS architecture
- Student dashboard: application tracking, AI resume insights, test analytics, mentorship workflow
- Recruiter dashboard: listings, ATS pipeline, interview orchestration, offer/review workflow
- Prisma schema for PostgreSQL with RBAC-ready user model
- AI endpoints with deterministic JSON outputs for resume scoring and review generation
- JWT auth endpoints and password hashing

## Project Structure

```txt
src/
  app/
    page.tsx                         # landing page
    auth/page.tsx                    # auth UI
    dashboard/student/page.tsx       # student dashboard
    dashboard/recruiter/page.tsx     # recruiter dashboard
    api/
      auth/login/route.ts
      auth/register/route.ts
      student/applications/route.ts
      recruiter/listings/route.ts
      ai/resume-screen/route.ts
      ai/review-generator/route.ts
  components/
    layout/dashboard-shell.tsx
    student/application-tracker.tsx
    recruiter/ats-overview.tsx
    charts/status-chart.tsx
  lib/
    auth/{jwt,password}.ts
    ai/{client,prompts}.ts
    db/prisma.ts
    store/dashboard-store.ts
prisma/schema.prisma
```

## Authentication Flow
1. `POST /api/auth/register` creates users with `STUDENT | RECRUITER | ADMIN` role.
2. `POST /api/auth/login` validates credentials and returns a JWT.
3. JWT payload includes `sub` and `role` for RBAC middleware/route guards.
4. Role-based layouts can be added via Next middleware and route groups.

## AI Prompt Templates
- `resumeScoringPrompt`: returns match %, missing skills, keyword suggestions, bullet improvements, confidence.
- `skillGapPrompt`: returns strengths/missing skills and milestone roadmap.
- `interviewFeedbackPrompt`: returns recommendation summary with confidence.

## Environment Variables

```bash
DATABASE_URL=postgresql://...
JWT_SECRET=replace-me
OPENAI_API_KEY=sk-...
REDIS_URL=redis://...
CLOUDINARY_URL=...
STRIPE_SECRET_KEY=...
```

## Deployment Guide

### Frontend (Vercel)
1. Import repo to Vercel.
2. Set environment variables.
3. Build command: `npm run build`.
4. Output: `.next`.

### Backend + DB
- Use Railway/Supabase/AWS RDS for PostgreSQL.
- Use Upstash/Elasticache for Redis.
- Run migrations: `npx prisma migrate deploy`.

### Uploads/Meetings/Payments
- Cloudinary for resume and offer-letter assets.
- Google Calendar API + Zoom/Meet link generation for scheduling.
- Stripe optional for mentorship payments.

## Performance & Scalability Notes
- SSR-ready dashboard routes
- Redis planned for session + analytics caching
- Indexed Prisma models for ATS/filter workflows
- Modular services for clean architecture and SOLID extension

