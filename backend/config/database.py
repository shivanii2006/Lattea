import os
from pymongo import MongoClient
from dotenv import load_dotenv

# Load env variables
load_dotenv()

MONGODB_URI = os.getenv('MONGODB_URI', 'mongodb://localhost:27017/lattea')
client = None
db = None

def get_db():
  global client, db
  if db is None:
    try:
      client = MongoClient(MONGODB_URI)
      db = client.get_default_database() if '?' in MONGODB_URI or '/' in MONGODB_URI.split('://')[-1] else client['lattea']
      print("MongoDB Connection Successful!")
      seed_database(db)
    except Exception as e:
      print(f"MongoDB connection failed: {e}")
      # Fallback to local default client if failure
      client = MongoClient('mongodb://localhost:27017/')
      db = client['lattea']
      seed_database(db)
  return db

def seed_database(database):
  products_col = database['products']
  # Seed only if empty
  if products_col.count_documents({}) == 0:
    print("Database is empty. Seeding core 4 menu products...")
    core_products = [
      {
        "name": "🍵 Matcha",
        "description": "Ceremonial-grade organic Uji matcha whisked with creamy steamed milk and a touch of organic agave.",
        "price": 290.00,
        "image": "/images/matcha_latte.jpg",
        "category": "Drinks",
        "availability": True
      },
      {
        "name": "🍫 Chocolate Latte",
        "description": "Single-origin Belgian dark chocolate melted into steamed whole milk, topped with house whipped cream and chocolate curls.",
        "price": 260.00,
        "image": "/images/chocolate_latte.jpg",
        "category": "Drinks",
        "availability": True
      },
      {
        "name": "🍓 Strawberry Latte",
        "description": "Layered luxury with homemade fresh organic strawberry reduction, chilled whole milk, and cold sweet foam.",
        "price": 280.00,
        "image": "/images/strawberry_latte.jpg",
        "category": "Drinks",
        "availability": True
      },
      {
        "name": "🍰 Cheesecake",
        "description": "A slice of decadent New York style cheesecake with a buttery graham crust, topped with fresh raspberries.",
        "price": 320.00,
        "image": "/images/cheesecake.jpg",
        "category": "Desserts",
        "availability": True
      }
    ]
    products_col.insert_many(core_products)
    print("Seeding completed successfully!")
