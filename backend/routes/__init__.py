from __future__ import annotations

from .auth import auth_bp
from .chat import chat_bp
from .conversation import conversation_bp
from .health import health_bp
from .upload import upload_bp


def register_blueprints(app):
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(chat_bp, url_prefix='/api/chat')
    app.register_blueprint(conversation_bp, url_prefix='/api/conversations')
    app.register_blueprint(upload_bp, url_prefix='/api/upload')
    app.register_blueprint(health_bp, url_prefix='/api')
