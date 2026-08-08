import os
from flask import Flask, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
from config.database import get_db

# Load environment variables
load_dotenv()

def create_app():
  app = Flask(__name__)
  
  # Configure CORS
  # Allows frontend local development server and Vercel domains
  CORS(app, resources={
    r"/api/*": {
      "origins": [
        "http://localhost:5173", 
        "http://127.0.0.1:5173",
        "http://localhost:5000",
        "*"
      ],
      "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
      "allow_headers": ["Content-Type", "Authorization"]
    }
  })

  # Register Blueprints
  from routes.auth import auth_bp
  from routes.products import products_bp
  from routes.orders import orders_bp

  app.register_blueprint(auth_bp, url_prefix='/api/auth')
  app.register_blueprint(products_bp, url_prefix='/api/products')
  app.register_blueprint(orders_bp, url_prefix='/api/orders')

  @app.route('/health', methods=['GET'])
  def health_check():
    try:
      db = get_db()
      return jsonify({
        "status": "healthy",
        "database": "connected",
        "message": "Lattea Backend API is running smoothly!"
      }), 200
    except Exception as e:
      return jsonify({
        "status": "unhealthy",
        "database": "disconnected",
        "error": str(e)
      }), 500

  @app.errorhandler(404)
  def not_found(e):
    return jsonify({"message": "Resource not found"}), 404

  @app.errorhandler(500)
  def server_error(e):
    return jsonify({"message": "Internal server error"}), 500

  # Trigger database connection and seeding on startup
  with app.app_context():
    try:
      print("Initializing database...")
      get_db()
    except Exception as err:
      print(f"Error seeding/connecting database on startup: {err}")

  return app

app = create_app()

if __name__ == '__main__':
  port = int(os.getenv('PORT', 5000))
  app.run(host='0.0.0.0', port=port, debug=True)
