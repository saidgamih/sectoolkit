# Security Toolkit MVP — Public Developer Tools Platform

## Vision

Build a fast, minimalist, SEO-friendly web platform offering free online security and cryptography tools for developers.

The platform should:
- attract organic traffic
- provide instant utility
- monetize with ads
- feel lightweight and trustworthy
- avoid unnecessary complexity

This is NOT an enterprise platform.
This is a public utility website similar to:
- JWT.io
- MD5HashGenerator
- RapidTables
- SmallDevTools

---

# Core Product Principles

## 1. Simplicity First
- one tool = one clean page
- minimal clicks
- no unnecessary forms
- instant results

## 2. Fast UX
- tools should work immediately
- minimal loading states
- mostly client-driven interactions through BFF

## 3. SEO Oriented
Each tool must have:
- dedicated SEO page
- indexable metadata
- descriptive URLs
- optimized content
- FAQ sections

Example:
```txt
/tools/password-generator
/tools/bcrypt-generator
/tools/jwt-decoder
/tools/base64-encoder
```

---

# Architecture

## Frontend (Main Entry Point)
Use:
- Next.js App Router
- TypeScript
- TailwindCSS
- shadcn/ui

The frontend acts as:
- UI layer
- BFF (Backend For Frontend)

Public users MUST NOT directly access FastAPI services.

---

## Backend
Use:
- FastAPI
- Python
- Service-based architecture

Backend should only accept requests from:
- Next.js BFF
- internal trusted network

---

## Database
Use:
- MariaDB

Minimal DB usage in MVP.

Mostly needed for:
- analytics
- rate limiting
- admin panel
- saved settings
- logs

---

# Infrastructure

## Containers
- nextjs
- fastapi
- mariadb
- nginx

## Deployment
- Docker Compose initially
- Easy migration to Kubernetes later

---

# MVP Features

## 1. Password Generator

### Features
- secure random generation
- configurable length
- uppercase/lowercase/numbers/symbols
- passphrase mode
- strength meter
- copy button

### UX
- generation updates instantly
- no page reloads

---

## 2. Hash Generator

### Algorithms
- MD5
- SHA1
- SHA256
- SHA512

### Features
- live hashing
- compare hashes
- file hashing later

---

## 3. Bcrypt Tool

### Features
- generate bcrypt hash
- verify password against hash
- configurable rounds

---

## 4. JWT Decoder

### Features
- decode JWT safely
- show header/payload
- expiration detection
- syntax highlighting
- warning banners

### Security Warnings
Show warning if:
- token expired
- weak algorithm used
- malformed token

---

## 5. Base64 Tool

### Features
- encode
- decode
- invalid input handling

---

# UI/UX Requirements

## Design Style
- modern
- lightweight
- dark-first theme
- terminal/dev aesthetic without overdoing it

## Layout
- top navigation
- searchable tools
- responsive design
- mobile friendly

## Important UX Rules
- no login required for public tools
- no unnecessary popups
- no forced signup
- instant interactions
- copy buttons everywhere

---

# SEO Requirements

## Critical
This project depends heavily on SEO traffic.

### Every tool page must include:
- optimized title
- meta description
- OpenGraph tags
- structured data
- canonical URLs

### Content Strategy
Each page should include:
- short explanation
- examples
- FAQs
- security notes

Example:
```txt
What is bcrypt?
Why is bcrypt secure?
When should you use bcrypt?
```

---

# Ads Strategy

## Goal
Monetize informational/developer traffic without hurting UX.

## Ads Placement
- sidebar ads
- inline content ads
- bottom ads

## Rules
- NEVER interrupt tool usage
- avoid aggressive popups
- avoid autoplay media
- maintain trust-focused design

---

# Security Requirements

## Public Abuse Protection

### Rate Limiting
Implement:
- IP-based rate limiting
- per-tool throttling
- burst protection

Example:
```txt
100 requests / 15 min per IP
```

---

## Request Validation
- input length limits
- file upload limits
- payload sanitization

---

## Logging
DO NOT log:
- passwords
- JWTs
- secrets
- hashes

Only log:
- metrics
- request counts
- errors

---

# API Architecture

## Flow

```txt
Browser
   ↓
Next.js BFF
   ↓
FastAPI Internal API
```

---

## Why BFF?
- hides backend services
- centralized validation
- easier rate limiting
- better analytics
- improved security

---

# Suggested Routes

## Frontend

```txt
/tools/password-generator
/tools/hash-generator
/tools/bcrypt
/tools/jwt-decoder
/tools/base64
```

---

## Internal API

```txt
/api/internal/password/generate
/api/internal/hash/generate
/api/internal/bcrypt/hash
/api/internal/bcrypt/verify
/api/internal/jwt/decode
```

Internal only.
Not publicly documented.

---

# Suggested Frontend Structure

```txt
frontend/
├── app/
│   ├── tools/
│   ├── api/
│   └── layout.tsx
├── components/
├── features/
├── services/
├── lib/
└── seo/
```

---

# Suggested Backend Structure

```txt
backend/
├── app/
│   ├── api/
│   ├── services/
│   ├── security/
│   ├── schemas/
│   ├── utils/
│   └── core/
├── tests/
└── Dockerfile
```

---

# Analytics

## Track
- most used tools
- response times
- country traffic
- tool popularity

## Suggested
- Plausible Analytics
OR
- self-hosted analytics

Avoid invasive tracking.

---

# Performance Goals

## Critical
Pages should feel instant.

### Targets
- Lighthouse > 90
- TTFB < 200ms
- optimized bundle size
- edge caching for static pages

---

# Nice Future Features

- Argon2 support
- HMAC generator
- RSA key generator
- SSL checker
- CSP analyzer
- Secret scanner
- Browser-side crypto mode
- PWA support
- API access plans

---

# MVP Deliverables

- working Next.js frontend
- working FastAPI backend
- Docker setup
- responsive UI
- SEO-ready pages
- rate limiting
- ad-ready layout
- production-ready architecture

---

# Important Development Rules

## Security
- never trust frontend input
- sanitize everything
- never store sensitive values

## UX
- tools must work with minimal friction
- prioritize clarity over fancy UI

## SEO
- every page must target searchable developer keywords

## Code Quality
- modular architecture
- reusable services/components
- typed APIs
- centralized error handling
