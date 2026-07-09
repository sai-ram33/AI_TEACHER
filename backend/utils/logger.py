from __future__ import annotations

import logging
from logging.handlers import RotatingFileHandler
from pathlib import Path

_request_logger = logging.getLogger('ai_teacher.request')


def configure_logging(app) -> None:
    log_dir = Path(app.config['LOG_FOLDER'])
    log_dir.mkdir(parents=True, exist_ok=True)

    formatter = logging.Formatter('%(asctime)s %(levelname)s %(name)s %(message)s')
    file_handler = RotatingFileHandler(log_dir / 'app.log', maxBytes=2_000_000, backupCount=5)
    file_handler.setFormatter(formatter)
    file_handler.setLevel(logging.INFO)

    error_handler = RotatingFileHandler(log_dir / 'error.log', maxBytes=2_000_000, backupCount=5)
    error_handler.setFormatter(formatter)
    error_handler.setLevel(logging.ERROR)

    app.logger.handlers.clear()
    app.logger.setLevel(logging.INFO)
    app.logger.addHandler(file_handler)
    app.logger.addHandler(error_handler)

    _request_logger.handlers.clear()
    _request_logger.setLevel(logging.INFO)
    _request_logger.addHandler(file_handler)


def get_request_logger():
    return _request_logger
