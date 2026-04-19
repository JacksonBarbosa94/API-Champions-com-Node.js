# 🏆 Projeto Champions API

API REST em Node.js + TypeScript para gerenciamento de clubes e jogadores.

## 🛠️ Tecnologias

- Node.js
- TypeScript
- Express
- CORS
- TSX (execucao em desenvolvimento)
- TSUP (build)

## 📁 Estrutura

```text
src/
  controllers/
  data/
  models/
  repositories/
  service/
  utils/
  app.ts
  routes.ts
  server.ts
```

## ✅ Pre-requisitos

- Node.js 18+
- npm

## 📦 Instalacao

```bash
npm install
```

## ⚙️ Variaveis de ambiente

Crie um arquivo `.env` na raiz do projeto com:

```env
PORT=3333
```

## ▶️ Execucao

Rodar em desenvolvimento:

```bash
npm run start:dev
```

Rodar em modo watch:

```bash
npm run start:watch
```

Build e execucao do dist:

```bash
npm run start:dist
```

## 🔌 Endpoints

Base URL: `http://localhost:{PORT}/api`

### 👤 Players

- `GET /players` - Lista todos os jogadores
- `GET /players/:id` - Busca jogador por ID
- `POST /players` - Cria jogador
- `PATCH /players/:id` - Atualiza jogador
- `DELETE /players/:id` - Remove jogador

### 🛡️ Clubs

- `GET /clubs` - Lista todos os clubes

## 📝 Observacoes

- O CORS esta configurado para permitir origem `http://localhost:3000`.
- O servidor sobe em `http://localhost:${PORT}` conforme definido no `.env`.
