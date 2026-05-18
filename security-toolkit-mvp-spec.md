# SaysuSec Toolkit — Public Developer Tools Platform

## Vision

A fast, minimalist, SEO-friendly web platform offering free online security and cryptography tools for developers.

The platform:
- attracts organic traffic
- provides instant utility
- monetizes with ads
- feels lightweight and trustworthy
- avoids unnecessary complexity

Similar to: JWT.io, MD5HashGenerator, RapidTables, SmallDevTools

---

# Core Product Principles

## 1. Simplicity First
- one tool = one clean page
- minimal clicks
- no unnecessary forms
- instant results

## 2. Fast UX
- tools work immediately
- no loading states for client-side tools
- bcrypt uses BFF for server-side computation

## 3. SEO Oriented
Each tool has:
- dedicated SEO page with metadata
- descriptive URLs
- OpenGraph tags
- FAQ sections
- security notes

---

# Architecture

## Frontend (Main Entry Point)
- Next.js 14 App Router
- TypeScript
- TailwindCSS
- shadcn/ui-style components

The frontend acts as:
- UI layer (client-side tools run in the browser)
- BFF (Backend For Frontend) for bcrypt only

## Backend
- FastAPI
- Python
- Only handles bcrypt (CPU-intensive hashing)
- Protected by internal API key header

## Database
- MariaDB (minimal usage for future analytics/rate-limiting)

---

# Infrastructure

## Containers
- nginx (reverse proxy, port 8080)
- nextjs (frontend + BFF)
- fastapi (bcrypt API only)
- mariadb

## Deployment
- Docker Compose
- Easy migration to Kubernetes later
- See DEPLOY.md for VPS deployment guide

---

# Tools (Current State)

## Client-Side Tools (no server calls)

### 1. Password Generator
**Route:** `/tools/password-generator`
- Cryptographically secure generation via `crypto.getRandomValues()`
- Configurable length (4-128)
- Uppercase/lowercase/numbers/symbols toggles
- Passphrase mode (random words)
- Strength meter with entropy calculation
- Instant regeneration

### 2. Hash Generator
**Route:** `/tools/hash-generator`
- MD5 (inline implementation)
- SHA-1, SHA-256, SHA-512 (Web Crypto API)
- Live hashing as you type
- Copy button

### 3. JWT Decoder
**Route:** `/tools/jwt-decoder`
- Client-side Base64URL decode
- Shows header & payload as formatted JSON
- Expiration detection
- Weak algorithm warnings (none, HS256)
- Auto-decodes on paste

### 4. Base64 Encoder/Decoder
**Route:** `/tools/base64`
- Encode text → Base64
- Decode Base64 → text
- Live conversion as you type
- Invalid input handling

### 5. UUID Generator
**Route:** `/tools/uuid-generator`
- UUID v4 (random) via `crypto.randomUUID()`
- UUID v7 (time-ordered)
- Bulk generation (1-50)
- Copy individual or all

### 6. URL Encoder/Decoder
**Route:** `/tools/url-encoder`
- encodeURIComponent mode
- encodeURI mode
- Decode mode
- Live conversion

### 7. Unix Timestamp Converter
**Route:** `/tools/timestamp-converter`
- Live current timestamp (updates every second)
- Timestamp → human-readable date (UTC, ISO, local)
- Date → timestamp (seconds + milliseconds)
- Auto-detects seconds vs milliseconds

### 8. HTML Entity Encoder/Decoder
**Route:** `/tools/html-entity`
- Encode special chars to HTML entities
- Decode entities back to text
- XSS prevention focused
- Live conversion

### 9. Random String Generator
**Route:** `/tools/random-string`
- Presets: hex, alphanumeric, alpha lowercase, numeric, URL-safe
- Configurable length (1-512)
- Bulk generation (1-25)
- Uses Web Crypto API

---

## Server-Side Tools (BFF → FastAPI)

### 10. Bcrypt Generator & Verifier
**Route:** `/tools/bcrypt`
- Generate bcrypt hash from password
- Verify password against hash
- Configurable rounds (4-16, default 12)
- Server-side because bcrypt is intentionally CPU-intensive

**BFF Routes:**
- `POST /api/bcrypt/hash`
- `POST /api/bcrypt/verify`

**Internal API Routes:**
- `POST /api/internal/bcrypt/hash`
- `POST /api/internal/bcrypt/verify`

---

# API Architecture

## Flow (Bcrypt only)

```
Browser → Next.js BFF (/api/bcrypt/*) → FastAPI (/api/internal/bcrypt/*)
```

All other tools run entirely in the browser.

## Security
- Internal API protected by `X-Internal-Key` header
- Public users cannot access FastAPI directly (nginx blocks `/api/internal`)
- Rate limiting via slowapi
- Input validation on BFF and backend
- No sensitive data logged

---

# UI/UX

## Design
- Dark-first theme
- Terminal/dev aesthetic
- Modern, lightweight
- Responsive (mobile-friendly)

## Layout
- Top navigation with all tools
- Tool cards on homepage
- Copy buttons everywhere
- Instant interactions (no page reloads)

## Rules
- No login required
- No popups or forced signup
- No unnecessary forms

---

# SEO

## Every tool page includes:
- Optimized `<title>` and meta description
- OpenGraph tags
- Keyword-rich content
- FAQ sections with `<details>` elements
- Security notes where relevant

---

# Project Structure

```
├── frontend/                 # Next.js 14 App Router
│   ├── src/
│   │   ├── app/
│   │   │   ├── api/bcrypt/   # BFF routes (bcrypt only)
│   │   │   ├── tools/        # Tool pages (10 tools)
│   │   │   ├── layout.tsx    # Root layout with header/footer
│   │   │   └── page.tsx      # Homepage with tool grid
│   │   ├── components/
│   │   │   ├── ui/           # Button, Card, Input, etc.
│   │   │   └── layout/       # Header
│   │   └── lib/
│   │       ├── api.ts        # Internal fetch helper (bcrypt)
│   │       └── utils.ts      # cn() utility
│   ├── public/
│   ├── Dockerfile
│   └── package.json
├── backend/                  # FastAPI (bcrypt only)
│   ├── app/
│   │   ├── api/
│   │   │   └── bcrypt_routes.py
│   │   ├── services/
│   │   │   └── bcrypt_service.py
│   │   ├── schemas/
│   │   │   └── bcrypt.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   └── security.py
│   │   └── main.py
│   ├── requirements.txt
│   └── Dockerfile
├── nginx/
│   ├── nginx.conf
│   └── Dockerfile
├── docker-compose.yml
├── .env.example
├── DEPLOY.md
└── README.md
```

---

# Future Features

- Argon2 support (server-side)
- HMAC generator
- RSA/SSH key generator
- SSL certificate decoder
- CSP header builder
- Secrets scanner (paste code, detect leaked keys)
- Regex tester
- Chmod calculator
- DNS lookup
- Hash identifier
- Ad placements (sidebar, inline, bottom)
- Plausible Analytics integration
- PWA support

---

# Development

## Local Dev
```bash
cd frontend && npm install && npm run dev   # http://localhost:3000
cd backend && pip install -r requirements.txt && uvicorn app.main:app --reload  # http://localhost:8000
```

## Docker
```bash
cp .env.example .env  # Edit with secure values
docker compose up --build  # http://localhost:8080
```

---

# Important Rules

## Security
- Never trust frontend input
- Sanitize everything on BFF layer
- Never store passwords, JWTs, or secrets
- Internal API key required for backend access

## UX
- Tools must work with minimal friction
- Client-side where possible (instant, private)
- Server-side only when necessary (bcrypt)

## SEO
- Every page targets searchable developer keywords
- Structured content with FAQs

## Code Quality
- Modular architecture
- Typed APIs (TypeScript + Pydantic)
- Centralized error handling
- Reusable components
