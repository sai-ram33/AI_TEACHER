from __future__ import annotations

from flask_sqlalchemy import SQLAlchemy


db = SQLAlchemy()


def init_app(app):
    db.init_app(app)


from .user import User  # noqa: E402,F401
from .conversation import Conversation  # noqa: E402,F401
from .message import Message  # noqa: E402,F401
