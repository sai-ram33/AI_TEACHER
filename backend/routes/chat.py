from __future__ import annotations

import json
from pathlib import Path

from flask import Blueprint, current_app, jsonify, request
from flask_jwt_extended import get_jwt_identity

from middleware.auth import jwt_required_json
from models import db
from models.conversation import Conversation
from models.message import Message
from services.llm_service import LLMService
from services.speech_service import SpeechService
from services.vision_service import VisionService
from utils.helpers import safe_filename
from utils.validators import as_int, normalize_message_type

chat_bp = Blueprint('chat', __name__)
llm_service = LLMService()
speech_service = SpeechService()
vision_service = VisionService()


def _get_or_create_conversation(user_id: int, conversation_id: int | None, title: str | None = None) -> Conversation:
    if conversation_id:
        conversation = Conversation.query.filter_by(id=conversation_id, user_id=user_id).first()
        if conversation:
            return conversation
    conversation = Conversation(user_id=user_id, title=title or 'New Conversation')
    db.session.add(conversation)
    db.session.flush()
    return conversation


def _conversation_context(conversation: Conversation, limit: int = 8) -> str:
    messages = Message.query.filter_by(conversation_id=conversation.id).order_by(Message.created_at.desc()).limit(limit).all()
    lines = []
    for msg in reversed(messages):
        lines.append(f'{msg.sender}: {msg.message}')
    return '\n'.join(lines)


def _store_message(conversation_id: int, sender: str, message: str, message_type: str) -> Message:
    item = Message(conversation_id=conversation_id, sender=sender, message=message, message_type=message_type)
    db.session.add(item)
    return item


@chat_bp.post('/text')
@jwt_required_json
def chat_text():
    data = request.get_json(silent=True) or {}
    user_id = int(get_jwt_identity())
    conversation_id = as_int(data.get('conversation_id'))
    user_message = (data.get('message') or '').strip()

    if not user_message:
        return jsonify(success=False, message='Message is required', error='empty message'), 400

    conversation = _get_or_create_conversation(user_id, conversation_id, title=user_message[:60])
    _store_message(conversation.id, 'user', user_message, 'text')
    context = _conversation_context(conversation)
    llm_result = llm_service.generate(user_message, conversation_context=context, modality='text')
    assistant_payload = llm_result.content
    assistant_text = json.dumps(assistant_payload.get('content', {}), ensure_ascii=False)
    _store_message(conversation.id, 'assistant', assistant_text, 'text')
    db.session.commit()

    return jsonify(
        success=True,
        message='Text chat processed',
        data={
            'conversation': conversation.to_dict(),
            'response': assistant_payload,
        },
    )


@chat_bp.post('/audio')
@jwt_required_json
def chat_audio():
    user_id = int(get_jwt_identity())
    conversation_id = as_int(request.form.get('conversation_id'))
    audio = request.files.get('file') or request.files.get('audio')
    if not audio:
        return jsonify(success=False, message='Audio file is required', error='missing file'), 400

    upload_folder = Path(current_app.config['UPLOAD_FOLDER'])
    upload_folder.mkdir(parents=True, exist_ok=True)
    filename = safe_filename(audio.filename or 'audio.wav')
    file_path = upload_folder / filename
    audio.save(file_path)

    transcript = speech_service.transcribe(str(file_path))
    conversation = _get_or_create_conversation(user_id, conversation_id, title=transcript[:60])
    _store_message(conversation.id, 'user', transcript, 'audio')
    context = _conversation_context(conversation)
    llm_result = llm_service.generate(transcript, conversation_context=context, modality='audio')
    assistant_payload = llm_result.content
    _store_message(conversation.id, 'assistant', json.dumps(assistant_payload.get('content', {}), ensure_ascii=False), 'text')
    db.session.commit()

    return jsonify(success=True, message='Audio chat processed', data={'conversation': conversation.to_dict(), 'transcript': transcript, 'response': assistant_payload})


@chat_bp.post('/image')
@jwt_required_json
def chat_image():
    user_id = int(get_jwt_identity())
    conversation_id = as_int(request.form.get('conversation_id'))
    image = request.files.get('file') or request.files.get('image')
    if not image:
        return jsonify(success=False, message='Image file is required', error='missing file'), 400

    upload_folder = Path(current_app.config['UPLOAD_FOLDER'])
    upload_folder.mkdir(parents=True, exist_ok=True)
    filename = safe_filename(image.filename or 'image.png')
    file_path = upload_folder / filename
    image.save(file_path)

    analysis = vision_service.analyze(str(file_path))
    conversation = _get_or_create_conversation(user_id, conversation_id, title='Visual question')
    _store_message(conversation.id, 'user', analysis, 'image')
    context = _conversation_context(conversation)
    llm_result = llm_service.generate(analysis, conversation_context=context, modality='image')
    assistant_payload = llm_result.content
    _store_message(conversation.id, 'assistant', json.dumps(assistant_payload.get('content', {}), ensure_ascii=False), 'text')
    db.session.commit()

    return jsonify(success=True, message='Image chat processed', data={'conversation': conversation.to_dict(), 'analysis': analysis, 'response': assistant_payload})


@chat_bp.get('/history/<int:conversation_id>')
@jwt_required_json
def history(conversation_id: int):
    conversation = Conversation.query.filter_by(id=conversation_id, user_id=int(get_jwt_identity())).first()
    if not conversation:
        return jsonify(success=False, message='Conversation not found', error='not found'), 404
    messages = Message.query.filter_by(conversation_id=conversation.id).order_by(Message.created_at.asc()).all()
    return jsonify(success=True, message='Chat history fetched', data={'conversation': conversation.to_dict(), 'messages': [item.to_dict() for item in messages]})


@chat_bp.delete('/message/<int:message_id>')
@jwt_required_json
def delete_message(message_id: int):
    message = Message.query.join(Conversation).filter(Message.id == message_id, Conversation.user_id == int(get_jwt_identity())).first()
    if not message:
        return jsonify(success=False, message='Message not found', error='not found'), 404
    db.session.delete(message)
    db.session.commit()
    return jsonify(success=True, message='Message deleted', data={})


@chat_bp.delete('/message')
@jwt_required_json
def delete_message_by_payload():
    data = request.get_json(silent=True) or {}
    message_id = as_int(data.get('message_id') or request.args.get('message_id'))
    if not message_id:
        return jsonify(success=False, message='Message id is required', error='missing message_id'), 400
    message = Message.query.join(Conversation).filter(Message.id == message_id, Conversation.user_id == int(get_jwt_identity())).first()
    if not message:
        return jsonify(success=False, message='Message not found', error='not found'), 404
    db.session.delete(message)
    db.session.commit()
    return jsonify(success=True, message='Message deleted', data={})


@chat_bp.delete('/clear/<int:conversation_id>')
@jwt_required_json
def clear_conversation(conversation_id: int):
    conversation = Conversation.query.filter_by(id=conversation_id, user_id=int(get_jwt_identity())).first()
    if not conversation:
        return jsonify(success=False, message='Conversation not found', error='not found'), 404
    Message.query.filter_by(conversation_id=conversation.id).delete()
    db.session.commit()
    return jsonify(success=True, message='Conversation cleared', data={})
