from __future__ import annotations

from flask import jsonify

from ai.exceptions import AIInitializationError, AIProviderNotConfigured, InvalidPrompt, ModelNotFound, UnsupportedInput


def register_error_handlers(app):
    @app.errorhandler(AIProviderNotConfigured)
    @app.errorhandler(ModelNotFound)
    @app.errorhandler(InvalidPrompt)
    @app.errorhandler(UnsupportedInput)
    @app.errorhandler(AIInitializationError)
    def handle_ai_errors(error):
        return jsonify(success=False, message='AI request failed', error=str(error)), 400

    @app.errorhandler(400)
    def bad_request(error):
        return jsonify(success=False, message='Bad request', error=str(error.description if hasattr(error, 'description') else error)), 400

    @app.errorhandler(401)
    def unauthorized(error):
        return jsonify(success=False, message='Unauthorized', error=str(error.description if hasattr(error, 'description') else error)), 401

    @app.errorhandler(404)
    def not_found(error):
        return jsonify(success=False, message='Not found', error='Endpoint does not exist'), 404

    @app.errorhandler(413)
    def too_large(error):
        return jsonify(success=False, message='File too large', error='Upload exceeds maximum size'), 413

    @app.errorhandler(Exception)
    def internal_error(error):
        app.logger.exception('Unhandled exception: %s', error)
        return jsonify(success=False, message='Internal server error', error=str(error)), 500
