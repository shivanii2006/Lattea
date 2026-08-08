from flask import Blueprint, jsonify
from bson import ObjectId
from config.database import get_db

products_bp = Blueprint('products', __name__)

def serialize_doc(doc):
  if doc is not None:
    doc['_id'] = str(doc['_id'])
  return doc

@products_bp.route('', methods=['GET'])
def get_all_products():
  try:
    db = get_db()
    products = list(db['products'].find())
    return jsonify([serialize_doc(p) for p in products]), 200
  except Exception as e:
    return jsonify({"message": "Database query error", "error": str(e)}), 500

@products_bp.route('/<product_id>', methods=['GET'])
def get_product(product_id):
  try:
    db = get_db()
    product = db['products'].find_one({"_id": ObjectId(product_id)})
    if not product:
      return jsonify({"message": "Product not found"}), 404
    return jsonify(serialize_doc(product)), 200
  except Exception as e:
    return jsonify({"message": "Invalid product ID or query error", "error": str(e)}), 400
