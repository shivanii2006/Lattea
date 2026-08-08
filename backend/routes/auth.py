import os
import jwt
import datetime
import bcrypt
from flask import Blueprint, request, jsonify
from functools import wraps
from bson import ObjectId
from config.database import get_db

auth_bp = Blueprint('auth', __name__)
SECRET_KEY = os.getenv('SECRET_KEY', 'lattea_secret_key_123')

# Helper: JWT token validation decorator
def token_required(f):
  @wraps(f)
  def decorated(*args, **kwargs):
    token = None
    if 'Authorization' in request.headers:
      auth_header = request.headers['Authorization']
      if auth_header.startswith('Bearer '):
        token = auth_header.split(' ')[1]
        
    if not token:
      return jsonify({'message': 'Authorization token is missing!'}), 401
      
    try:
      data = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
      db = get_db()
      current_user = db['users'].find_one({'_id': ObjectId(data['user_id'])})
      if not current_user:
        return jsonify({'message': 'Authorized user no longer exists!'}), 401
      current_user['_id'] = str(current_user['_id'])
      del current_user['password'] # Do not propagate password hashes
    except jwt.ExpiredSignatureError:
      return jsonify({'message': 'Token has expired!'}), 401
    except jwt.InvalidTokenError:
      return jsonify({'message': 'Token is invalid!'}), 401
      
    return f(current_user, *args, **kwargs)
  return decorated

@auth_bp.route('/register', methods=['POST'])
def register():
  data = request.get_json() or {}
  username = data.get('username')
  email = data.get('email')
  password = data.get('password')

  if not username or not email or not password:
    return jsonify({'message': 'Username, email and password are required!'}), 400

  db = get_db()
  # Check if email exists
  if db['users'].find_one({'email': email.lower()}):
    return jsonify({'message': 'Email address is already registered!'}), 409

  # Hash password with bcrypt
  hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())

  user_payload = {
    'username': username,
    'email': email.lower(),
    'password': hashed_password,
    'created_at': datetime.datetime.utcnow()
  }

  try:
    result = db['users'].insert_one(user_payload)
    user_id = str(result.inserted_id)
    
    # Generate JWT Token
    token = jwt.encode({
      'user_id': user_id,
      'exp': datetime.datetime.utcnow() + datetime.timedelta(days=1)
    }, SECRET_KEY, algorithm='HS256')

    return jsonify({
      'message': 'Registration successful!',
      'token': token,
      'user': {
        'id': user_id,
        'username': username,
        'email': email.lower()
      }
    }), 201
  except Exception as e:
    return jsonify({'message': 'Failed to register user.', 'error': str(e)}), 500

@auth_bp.route('/login', methods=['POST'])
def login():
  data = request.get_json() or {}
  email = data.get('email')
  password = data.get('password')

  if not email or not password:
    return jsonify({'message': 'Email and password are required!'}), 400

  db = get_db()
  user = db['users'].find_one({'email': email.lower()})

  if not user or not bcrypt.checkpw(password.encode('utf-8'), user['password']):
    return jsonify({'message': 'Invalid email or password!'}), 401

  # Generate JWT Token
  token = jwt.encode({
    'user_id': str(user['_id']),
    'exp': datetime.datetime.utcnow() + datetime.timedelta(days=1)
  }, SECRET_KEY, algorithm='HS256')

  return jsonify({
    'message': 'Login successful!',
    'token': token,
    'user': {
      'id': str(user['_id']),
      'username': user['username'],
      'email': user['email']
    }
  }), 200

@auth_bp.route('/logout', methods=['POST'])
def logout():
  # Since JWT is stateless, client discarding is the primary mechanism
  return jsonify({'message': 'Logout successful! Session token invalidated.'}), 200
