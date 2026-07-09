from __future__ import annotations

from sqlalchemy import text


def is_database_connected(db) -> bool:
    try:
        db.session.execute(text('SELECT 1'))
        return True
    except Exception:
        return False
