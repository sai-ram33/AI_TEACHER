from __future__ import annotations

import os
from datetime import timedelta
from pathlib import Path

from dotenv import load_dotenv

load_dotenv()

BASE_DIR = Path(__file__).resolve().parent


class Config:
    SECRET_KEY = os.getenv('SECRET_KEY', 'change-me')
    SQLALCHEMY_DATABASE_URI = os.getenv('DATABASE_URL', 'sqlite:///ai_teacher.db')
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY', SECRET_KEY)
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(minutes=int(os.getenv('JWT_ACCESS_TOKEN_EXPIRES_MINUTES', '30')))
    JWT_REFRESH_TOKEN_EXPIRES = timedelta(days=int(os.getenv('JWT_REFRESH_TOKEN_EXPIRES_DAYS', '30')))
    UPLOAD_FOLDER = os.getenv('UPLOAD_FOLDER', str(BASE_DIR / 'uploads'))
    LOG_FOLDER = os.getenv('LOG_FOLDER', str(BASE_DIR / 'logs'))
    MAX_CONTENT_LENGTH = int(os.getenv('MAX_CONTENT_LENGTH', str(25 * 1024 * 1024)))
    CORS_ORIGINS = [origin.strip() for origin in os.getenv('CORS_ORIGINS', 'http://localhost:5173,http://127.0.0.1:5173').split(',') if origin.strip()]
    AI_PROVIDER = os.getenv('AI_PROVIDER', 'custom')
    HF_API_TOKEN = os.getenv('HF_API_TOKEN', '')
    HF_TEXT_MODEL = os.getenv('HF_TEXT_MODEL', '')
    HF_VISION_MODEL = os.getenv('HF_VISION_MODEL', '')
    HF_AUDIO_MODEL = os.getenv('HF_AUDIO_MODEL', '')
    HF_EMBEDDING_MODEL = os.getenv('HF_EMBEDDING_MODEL', '')
