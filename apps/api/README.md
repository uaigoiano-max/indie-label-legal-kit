# Indie Legal Kit — API (Fase A)

Backend MVP para o painel: auth, org/RBAC, templates, contratos, versões, revisão, auditoria append-only e stub de assinatura.

## Stack
- Fastify + TypeScript
- Prisma + SQLite (dev default) / Postgres (prod/docker)
- JWT auth + bcryptjs
- Zod validation

## Rodar local (SQLite, zero infra)
```bash
cd apps/api
cp .env.example .env
npm install
npm run prisma:generate
npx prisma migrate dev --name init
npm run dev
```
API: `http://localhost:3001`

## Rodar com Postgres (Docker)
```bash
cd apps/api
docker compose up -d
# no .env, use DATABASE_URL postgres
npm install
npm run prisma:generate
npm run prisma:deploy
npm run dev
```

## Endpoints principais
- `POST /auth/register` `{orgName,name,email,password}`
- `POST /auth/login` `{email,password}`
- `GET /auth/me` (Bearer token)
- `GET /templates`
- `GET /contracts`
- `POST /contracts` `{templateId,title,jurisdiction,input,renderedMd}`
- `GET /contracts/:id`
- `POST /contracts/:id/versions` `{input,renderedMd}`
- `POST /contracts/:id/review` `{status: REVIEW|APPROVED|DRAFT, comment?}` (ADMIN/LEGAL)
- `POST /contracts/:id/signature/send` `{provider,signerEmail,signerName}` (stub)
- `POST /webhooks/signature` (stub receiver)
- `GET /contracts/:id/events`

## RBAC
- `ADMIN`: tudo
- `LEGAL`: leitura + escrita + revisão/assinatura
- `ARTIST`: leitura + escrita
- `VIEWER`: leitura

## Produção (próximos passos)
- Trocar SQLite por Postgres gerenciado
- Auth OIDC/OAuth (Auth.js/Clerk)
- SignatureAdapter real (Clicksign/DocuSign) + validação de webhook
- Auditoria append-only com trigger no banco
- Storage S3/R2 para artefatos assinados
- Observabilidade, backups, rate limit, políticas LGPD
