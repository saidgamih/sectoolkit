# Security Toolkit MVP

A fast, minimalist web platform offering free online security and cryptography tools for developers.

## Tools

- **Password Generator** - Secure random passwords & passphrases
- **Hash Generator** - MD5, SHA1, SHA256, SHA512
- **Bcrypt Generator** - Hash & verify passwords with bcrypt
- **JWT Decoder** - Decode and inspect JSON Web Tokens
- **Base64 Encoder/Decoder** - Encode and decode Base64 strings

## Architecture

```
Browser → Nginx → Next.js (BFF) → FastAPI (Internal API)
                                 → MariaDB
```

## Quick Start

1. Copy environment variables:
```bash
cp .env.example .env
# Edit .env with secure values
```

2. Start all services:
```bash
docker-compose up --build
```

3. Open http://localhost in your browser.

## Development

### Frontend (Next.js)
```bash
cd frontend
npm install
npm run dev
```

### Backend (FastAPI)
```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload
```

## Project Structure

```
├── frontend/          # Next.js App Router (BFF + UI)
│   ├── src/
│   │   ├── app/       # Pages & API routes
│   │   ├── components/# UI components
│   │   └── lib/       # Utilities
│   └── Dockerfile
├── backend/           # FastAPI internal API
│   ├── app/
│   │   ├── api/       # Route handlers
│   │   ├── services/  # Business logic
│   │   ├── schemas/   # Pydantic models
│   │   └── core/      # Config & security
│   └── Dockerfile
├── nginx/             # Reverse proxy
├── docker-compose.yml
└── .env.example
```

## Security

- Internal API protected by API key header
- Public users cannot access FastAPI directly
- Rate limiting via slowapi
- Input validation on both BFF and backend
- No sensitive data logged
