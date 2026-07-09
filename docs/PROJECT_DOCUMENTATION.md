# AI Teacher Project Documentation

## Project Overview

AI Teacher is a full-stack learning assistant built with a React frontend, Flask backend, and PostgreSQL database. The current architecture keeps the UI unchanged while the backend returns structured placeholder AI responses until a Hugging Face model is added later.

### Goals

- Keep the frontend stable and responsive.
- Preserve the existing API contract.
- Store conversations and uploads in PostgreSQL.
- Keep the AI layer isolated, replaceable, and provider-agnostic.
- Prepare the codebase for future Hugging Face integration without changing routes or UI.

### Technology Stack

- Frontend: React, Vite, TypeScript, motion, Tailwind CSS utilities
- Backend: Flask, SQLAlchemy, Flask-JWT-Extended, Flask-Migrate, Flask-CORS
- Database: PostgreSQL
- AI Layer: placeholder-only architecture in `backend/ai/`

## Architecture

```mermaid
flowchart LR
  UI[React Frontend] --> API[Flask API]
  API --> DB[(PostgreSQL)]
  API --> AI[backend/ai placeholder manager]
  AI --> RESP[Structured JSON response]
  RESP --> UI
```

## Folder Structure

### Frontend

- `frontend/src/app/` contains the main application shell and feature components.
- `frontend/src/api/api.js` contains the shared API wrapper.
- `frontend/src/styles/` contains global styles and theme files.

### Backend

- `backend/app.py` creates the Flask application.
- `backend/routes/` contains blueprints for auth, chat, upload, conversation, and health.
- `backend/models/` contains SQLAlchemy models.
- `backend/services/` contains the application services.
- `backend/middleware/` contains auth and error handling helpers.
- `backend/utils/` contains utility helpers and constants.
- `backend/ai/` contains the provider-agnostic AI architecture.

## Frontend Documentation

### Core Components

- `App.tsx` coordinates login state, theme state, and chat interactions.
- `ChatArea.tsx` handles text input, media attachment controls, and chat message rendering.
- `LoginPage.tsx` provides the authentication UI.
- `ProfilePage.tsx` provides user profile interactions.
- `LeftSidebar.tsx`, `RightSidebar.tsx`, and `TopNavbar.tsx` control the app layout.

### API Integration

The frontend uses a shared client at `frontend/src/api/api.js` with base URL `http://127.0.0.1:5000/api`.

### Responsive Behavior

The current layout uses flexible panels and CSS utility classes so the application can adapt to desktop and smaller displays.

## Backend Documentation

### Blueprints

- `routes/auth.py` handles register, login, logout, refresh, and current-user lookup.
- `routes/chat.py` handles text, audio, and image chat requests plus chat history and deletion.
- `routes/upload.py` handles file uploads.
- `routes/conversation.py` handles conversation CRUD.
- `routes/health.py` exposes health checks.

### Services

- `services/llm_service.py` is the public AI service used by chat routes.
- `services/speech_service.py` and `services/vision_service.py` are placeholder-only helpers.
- `services/database.py` checks database connectivity.

### Middleware

- `middleware/auth.py` enforces JWT protection.
- `middleware/error_handler.py` returns consistent JSON errors.

### Utilities

- `utils/logger.py` configures request and error logging.
- `utils/helpers.py` contains filename and filesystem helpers.
- `utils/validators.py` handles basic request validation.
- `utils/constants.py` stores allowed file types and message types.

## AI Architecture

### Current State

The active AI layer is placeholder-only and lives in `backend/ai/`.

### Key Files

- `backend/ai/base_model.py` defines the abstract contract.
- `backend/ai/ai_manager.py` owns the active AI object.
- `backend/ai/prompt_manager.py` builds prompts.
- `backend/ai/response_formatter.py` standardizes AI outputs.
- `backend/ai/model_registry.py` is empty until models are registered.
- `backend/ai/exceptions.py` defines AI-specific exceptions.
- `backend/ai/schemas.py` defines shared response dataclasses.

### Future Hugging Face Integration

When ready, add your provider only under `backend/ai/providers/`, then inject it into `AIManager`. The API routes do not need to change.

```mermaid
flowchart TD
  Prompt[PromptManager] --> Manager[AIManager]
  Manager --> Provider[Future Hugging Face Provider]
  Provider --> Formatter[ResponseFormatter]
  Formatter --> ChatRoute[Existing chat routes]
```

## Database Documentation

### Current Tables

- `users`
- `conversations`
- `messages`

### Relationships

- A user has many conversations.
- A conversation has many messages.
- Messages are deleted when their conversation is deleted.

### Migration Strategy

- SQLAlchemy models define the schema.
- Flask-Migrate manages schema changes.
- Migration files live in `backend/migrations/`.

## API Documentation

### Authentication

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `POST /api/auth/refresh`
- `GET /api/auth/me`

### Conversation

- `POST /api/conversations`
- `GET /api/conversations`
- `PUT /api/conversations/<id>`
- `DELETE /api/conversations/<id>`

### Chat

- `POST /api/chat/text`
- `POST /api/chat/audio`
- `POST /api/chat/image`
- `GET /api/chat/history/<conversation_id>`
- `DELETE /api/chat/message/<message_id>`
- `DELETE /api/chat/clear/<conversation_id>`

### Upload

- `POST /api/upload`

### Health

- `GET /api/health`

## Security Documentation

- JWT protects private APIs.
- Passwords are hashed before storage.
- Uploaded files are validated by extension.
- Errors are returned as JSON.
- Environment variables hold secrets.

## Deployment Documentation

### Development

1. Configure the `.env` file.
2. Install dependencies.
3. Run migrations.
4. Start Flask.
5. Start Vite.

### Build Commands

- Backend compile check: `python -m compileall backend`
- Frontend build: `npm run build`

## Future AI Documentation

The following are intentionally not implemented yet:

- Hugging Face Hub text model
- Hugging Face Hub vision model
- Hugging Face Hub speech model
- Embeddings
- RAG
- Vector database integration
- Streaming responses

When added later, these should plug into `backend/ai/providers/` and the `AIManager` interface only.
