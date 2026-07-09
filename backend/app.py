from __future__ import annotations

import os
from datetime import datetime, timezone
from pathlib import Path

from flask import Flask, jsonify, request
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_migrate import Migrate

from config import Config
from middleware.error_handler import register_error_handlers
from routes.auth import blocklist
from models import db, init_app as init_models
from routes import register_blueprints
from services.database import is_database_connected
from utils.logger import configure_logging, get_request_logger

jwt = JWTManager()
migrate = Migrate()


def create_app(config_object: type[Config] | None = None) -> Flask:
    app = Flask(__name__)
    app.config.from_object(config_object or Config)

    Path(app.config['UPLOAD_FOLDER']).mkdir(parents=True, exist_ok=True)
    Path(app.config['LOG_FOLDER']).mkdir(parents=True, exist_ok=True)

    configure_logging(app)

    CORS(
        app,
        resources={r"/api/*": {"origins": app.config['CORS_ORIGINS']}},
        supports_credentials=True,
    )

    init_models(app)
    jwt.init_app(app)
    migrate.init_app(app, db)
    register_blueprints(app)
    register_error_handlers(app)

    @jwt.token_in_blocklist_loader
    def check_if_token_revoked(_jwt_header, jwt_payload):
        return jwt_payload['jti'] in blocklist

    @app.before_request
    def start_timer() -> None:
        request._start_time = datetime.now(timezone.utc)  # type: ignore[attr-defined]

    @app.after_request
    def log_request(response):
        logger = get_request_logger()
        start = getattr(request, '_start_time', None)
        if start is not None:
            elapsed_ms = int((datetime.now(timezone.utc) - start).total_seconds() * 1000)
        else:
            elapsed_ms = None
        logger.info(
            '%s %s %s %sms',
            request.method,
            request.path,
            response.status_code,
            elapsed_ms if elapsed_ms is not None else 'n/a',
        )
        return response

    @app.get('/api/health')
    def health():
        return jsonify(
            success=True,
            message='Service is running',
            data={
                'status': 'running',
                'database': 'connected' if is_database_connected(db) else 'disconnected',
                'llm': 'available',
            },
        )

    @app.get('/')
    def root():
        return jsonify(success=True, message='AI Teacher backend running', data={'api': '/api/health'})

    return app


app = create_app()


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=int(os.getenv('PORT', '5000')), debug=True)
