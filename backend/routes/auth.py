from __future__ import annotations

from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token, create_refresh_token, get_jwt, get_jwt_identity, jwt_required

from middleware.auth import jwt_required_json
from models import db
from models.user import User
from utils.validators import is_strong_password, is_valid_email

auth_bp = Blueprint('auth', __name__)
blocklist = set()


def _token_payload(user: User):
    return {
        'accessToken': create_access_token(identity=str(user.id), additional_claims={'email': user.email}),
        'refreshToken': create_refresh_token(identity=str(user.id), additional_claims={'email': user.email}),
    }


@auth_bp.post('/register')
def register():
    data = request.get_json(silent=True) or {}
    full_name = (data.get('full_name') or data.get('fullName') or '').strip()
    email = (data.get('email') or '').strip().lower()
    password = data.get('password') or ''

    if not full_name:
        return jsonify(success=False, message='Full name is required', error='full_name missing'), 400
    if not is_valid_email(email):
        return jsonify(success=False, message='Valid email is required', error='email invalid'), 400
    if not is_strong_password(password):
        return jsonify(success=False, message='Password must be at least 8 characters and contain letters and numbers', error='weak password'), 400
    if User.query.filter_by(email=email).first():
        return jsonify(success=False, message='Email already registered', error='duplicate email'), 409

    user = User(full_name=full_name, email=email)
    user.set_password(password)
    db.session.add(user)
    db.session.commit()

    tokens = _token_payload(user)
    return jsonify(success=True, message='User registered successfully', data={'user': user.to_dict(), 'tokens': tokens}), 201


@auth_bp.post('/login')
def login():
    data = request.get_json(silent=True) or {}
    email = (data.get('email') or '').strip().lower()
    password = data.get('password') or ''

    user = User.query.filter_by(email=email).first()
    if not user or not user.check_password(password):
        return jsonify(success=False, message='Invalid credentials', error='authentication failed'), 401

    tokens = _token_payload(user)
    return jsonify(success=True, message='Login successful', data={'user': user.to_dict(), 'tokens': tokens})


@auth_bp.post('/logout')
@jwt_required()
def logout():
    blocklist.add(get_jwt()['jti'])
    return jsonify(success=True, message='Logged out successfully', data={})


@auth_bp.post('/refresh')
@jwt_required(refresh=True)
def refresh():
    user_id = get_jwt_identity()
    user = User.query.get(int(user_id)) if user_id else None
    if not user:
        return jsonify(success=False, message='User not found', error='invalid user'), 404
    return jsonify(success=True, message='Token refreshed', data={'tokens': _token_payload(user)})


@auth_bp.get('/me')
@jwt_required_json
def me():
    from flask_jwt_extended import get_jwt_identity

    user = User.query.get(int(get_jwt_identity()))
    if not user:
        return jsonify(success=False, message='User not found', error='invalid token subject'), 404
    return jsonify(success=True, message='Current user', data={'user': user.to_dict()})
