# Architecture Diagrams

## Request Flow

```mermaid
sequenceDiagram
  participant U as User
  participant F as Frontend
  participant B as Flask API
  participant DB as PostgreSQL
  participant AI as AI Manager

  U->>F: Send message
  F->>B: POST /api/chat/text
  B->>DB: Save message
  B->>AI: Call placeholder AI manager
  AI-->>B: Structured placeholder response
  B->>DB: Save assistant response
  B-->>F: JSON response
  F-->>U: Render chat content
```

## Layered Structure

```mermaid
flowchart TB
  Frontend --> Routes
  Routes --> Services
  Services --> AI
  Services --> Models
  Models --> Database[(PostgreSQL)]
```
