import datetime
import jwt
import os
from flask import Blueprint, request, jsonify
from bson import ObjectId
from config.database import get_db
from routes.auth import token_required

orders_bp = Blueprint('orders', __name__)
SECRET_KEY = os.getenv('SECRET_KEY', 'lattea_secret_key_123')

def serialize_doc(doc):
  if doc is not None:
    doc['_id'] = str(doc['_id'])
    if 'user_id' in doc and doc['user_id']:
      doc['user_id'] = str(doc['user_id'])
    if 'created_at' in doc:
      doc['created_at'] = doc['created_at'].isoformat()
  return doc

# Optional auth resolver for placing orders (enables logging in later to see it or guest checkouts)
def get_user_from_token():
  if 'Authorization' in request.headers:
    auth_header = request.headers['Authorization']
    if auth_header.startswith('Bearer '):
      token = auth_header.split(' ')[1]
      try:
        data = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
        return ObjectId(data['user_id'])
      except Exception:
        pass
  return None

@orders_bp.route('', methods=['POST'])
def place_order():
  data = request.get_json() or {}
  customer_name = data.get('customer_name')
  email = data.get('email')
  items = data.get('items')
  total_amount = data.get('total_amount')
  dining_type = data.get('dining_type', 'dine-in')
  table_number = data.get('table_number')
  delivery_address = data.get('delivery_address')

  if not customer_name or not email or not items or total_amount is None:
    return jsonify({'message': 'Missing required order details (customer_name, email, items, total_amount)'}), 400

  if len(items) == 0:
    return jsonify({'message': 'Cannot place an empty order'}), 400

  user_id = get_user_from_token()

  order_payload = {
    'user_id': user_id, # Can be None if guest
    'customer_name': customer_name,
    'email': email.lower(),
    'items': items,
    'total_amount': float(total_amount),
    'dining_type': dining_type,
    'table_number': table_number,
    'delivery_address': delivery_address,
    'order_status': 'Pending', # Pending, Confirmed, Completed
    'created_at': datetime.datetime.utcnow()
  }

  try:
    db = get_db()
    result = db['orders'].insert_one(order_payload)
    order_payload['_id'] = result.inserted_id
    
    return jsonify({
      'message': 'Order placed successfully!',
      'order': serialize_doc(order_payload)
    }), 201
  except Exception as e:
    return jsonify({'message': 'Failed to process order.', 'error': str(e)}), 500

@orders_bp.route('/user', methods=['GET'])
@token_required
def get_user_orders(current_user):
  try:
    db = get_db()
    user_orders = list(db['orders'].find({'user_id': ObjectId(current_user['_id'])}).sort('created_at', -1))
    return jsonify([serialize_doc(o) for o in user_orders]), 200
  except Exception as e:
    return jsonify({'message': 'Failed to retrieve order history.', 'error': str(e)}), 500
