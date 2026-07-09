# AI Teacher Backend

Production-ready Flask backend for the AI Teacher frontend.

## Features

- JWT auth with register/login/logout/refresh/me
- PostgreSQL via SQLAlchemy ORM
- Flask-Migrate support
- Text, audio, and image chat endpoints
- Structured response payloads for rich frontend rendering
- Upload endpoint for images, PDFs, and audio
- Logging and global error handling

## Setup

1. Create a virtual environment.
2. Install dependencies:

```bash
pip install -r requirements.txt
```

3. Copy `.env.example` to `.env` and configure `DATABASE_URL`.
4. Run migrations:

```bash
flask db upgrade
```

5. Start the app:

```bash
python app.py
```

or for production:

```bash
gunicorn app:app
```

## API Base URL

The frontend should use:

```text
http://127.0.0.1:5000/api
```

## Endpoints

- `POST /api/auth/register`
- `POST /api/auth/login`
- `POST /api/auth/logout`
- `POST /api/auth/refresh`
- `GET /api/auth/me`
- `POST /api/conversations`
- `GET /api/conversations`
- `PUT /api/conversations/<id>`
- `DELETE /api/conversations/<id>`
- `POST /api/chat/text`
- `POST /api/chat/audio`
- `POST /api/chat/image`
- `GET /api/chat/history/<conversation_id>`
- `DELETE /api/chat/message/<message_id>`
- `DELETE /api/chat/clear/<conversation_id>`
- `POST /api/upload`
- `GET /api/health`
