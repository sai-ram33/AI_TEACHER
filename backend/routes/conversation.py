from __future__ import annotations

from flask import Blueprint, jsonify, request
from flask_jwt_extended import get_jwt_identity

from middleware.auth import jwt_required_json
from models import db
from models.conversation import Conversation
from models.message import Message

auth_prefix = '/api/conversations'
conversation_bp = Blueprint('conversation', __name__)


@conversation_bp.post('')
@jwt_required_json
def create_conversation():
    data = request.get_json(silent=True) or {}
    title = (data.get('title') or 'New Conversation').strip() or 'New Conversation'
    conversation = Conversation(user_id=int(get_jwt_identity()), title=title)
    db.session.add(conversation)
    db.session.commit()
    return jsonify(success=True, message='Conversation created', data={'conversation': conversation.to_dict()}), 201


@conversation_bp.get('')
@jwt_required_json
def list_conversations():
    user_id = int(get_jwt_identity())
    conversations = Conversation.query.filter_by(user_id=user_id).order_by(Conversation.created_at.desc()).all()
    return jsonify(success=True, message='Conversations fetched', data={'conversations': [item.to_dict() for item in conversations]})


@conversation_bp.put('/<int:conversation_id>')
@jwt_required_json
def rename_conversation(conversation_id: int):
    data = request.get_json(silent=True) or {}
    conversation = Conversation.query.filter_by(id=conversation_id, user_id=int(get_jwt_identity())).first()
    if not conversation:
        return jsonify(success=False, message='Conversation not found', error='not found'), 404
    conversation.title = (data.get('title') or conversation.title).strip() or conversation.title
    db.session.commit()
    return jsonify(success=True, message='Conversation renamed', data={'conversation': conversation.to_dict()})


@conversation_bp.put('')
@jwt_required_json
def rename_conversation_by_payload():
    data = request.get_json(silent=True) or {}
    conversation_id = data.get('conversation_id') or request.args.get('conversation_id')
    title = (data.get('title') or '').strip()
    if not conversation_id:
      return jsonify(success=False, message='Conversation id is required', error='missing conversation_id'), 400
    conversation = Conversation.query.filter_by(id=int(conversation_id), user_id=int(get_jwt_identity())).first()
    if not conversation:
        return jsonify(success=False, message='Conversation not found', error='not found'), 404
    if title:
        conversation.title = title
        db.session.commit()
    return jsonify(success=True, message='Conversation renamed', data={'conversation': conversation.to_dict()})


@conversation_bp.delete('/<int:conversation_id>')
@jwt_required_json
def delete_conversation(conversation_id: int):
    conversation = Conversation.query.filter_by(id=conversation_id, user_id=int(get_jwt_identity())).first()
    if not conversation:
        return jsonify(success=False, message='Conversation not found', error='not found'), 404
    db.session.delete(conversation)
    db.session.commit()
    return jsonify(success=True, message='Conversation deleted', data={})


@conversation_bp.delete('')
@jwt_required_json
def delete_conversation_by_payload():
    conversation_id = request.args.get('conversation_id')
    if not conversation_id:
        data = request.get_json(silent=True) or {}
        conversation_id = data.get('conversation_id')
    if not conversation_id:
        return jsonify(success=False, message='Conversation id is required', error='missing conversation_id'), 400
    conversation = Conversation.query.filter_by(id=int(conversation_id), user_id=int(get_jwt_identity())).first()
    if not conversation:
        return jsonify(success=False, message='Conversation not found', error='not found'), 404
    db.session.delete(conversation)
    db.session.commit()
    return jsonify(success=True, message='Conversation deleted', data={})


@conversation_bp.delete('/<int:conversation_id>/messages')
@jwt_required_json
def clear_conversation(conversation_id: int):
    conversation = Conversation.query.filter_by(id=conversation_id, user_id=int(get_jwt_identity())).first()
    if not conversation:
        return jsonify(success=False, message='Conversation not found', error='not found'), 404
    Message.query.filter_by(conversation_id=conversation.id).delete()
    db.session.commit()
    return jsonify(success=True, message='Conversation cleared', data={})
