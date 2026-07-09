from __future__ import annotations

from pathlib import Path

from flask import Blueprint, jsonify, current_app, request
from flask_jwt_extended import jwt_required

from models import db
from utils.constants import ALLOWED_UPLOAD_EXTENSIONS
from utils.helpers import safe_filename
from utils.validators import allowed_file

upload_bp = Blueprint('upload', __name__)


@upload_bp.post('')
@jwt_required()
def upload_file():
    if 'file' not in request.files:
        return jsonify(success=False, message='File is required', error='missing file'), 400

    file = request.files['file']
    if not file.filename:
        return jsonify(success=False, message='File name is required', error='missing filename'), 400
    if not allowed_file(file.filename):
        return jsonify(success=False, message='Unsupported file type', error='invalid extension'), 400

    upload_folder = Path(current_app.config['UPLOAD_FOLDER'])
    upload_folder.mkdir(parents=True, exist_ok=True)
    filename = safe_filename(file.filename)
    path = upload_folder / filename
    file.save(path)

    return jsonify(success=True, message='File uploaded', data={'filename': filename, 'path': str(path), 'url': f'/uploads/{filename}'})
