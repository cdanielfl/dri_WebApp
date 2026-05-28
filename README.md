# DRI Intercâmbio

Sistema web full-stack para gestão de intercâmbio acadêmico (painel do estudante + API local).

## Requisitos

- Node.js 20+

## Execução local

1. Instale dependências:
   `npm install`
2. Rode em modo desenvolvimento:
   `npm run dev`
3. Acesse:
   `http://localhost:3000`

## Scripts úteis

- `npm run dev`: sobe frontend + backend via `server.ts`
- `npm run lint`: checagem TypeScript
- `npm run build`: build de produção (frontend e backend)
- `npm run start`: executa build de produção
- `npm run clean`: remove artefatos de build

## Verificação rápida

- Healthcheck da API:
  `GET http://localhost:3000/api/health`
