from flask_pymongo import PyMongo
from pymongo import MongoClient
import os

# Initialize PyMongo instance
mongo = PyMongo()

def init_db(app):
    """Initialize database connection"""
    mongo.init_app(app)
    return mongo

def get_db():
    """Get database instance"""
    return mongo.db

# Direct MongoDB client for advanced operations
def get_mongo_client():
    """Get MongoDB client for direct operations"""
    uri = os.getenv('MONGO_URI', 'mongodb://localhost:27017/aasiya_travel')
    client = MongoClient(uri)
    return client

# Collection helpers
def get_collection(collection_name):
    """Get a specific collection"""
    return mongo.db[collection_name]

# Common collections
def get_users_collection():
    return get_collection('users')

def get_trips_collection():
    return get_collection('trips')

def get_destinations_collection():
    return get_collection('destinations')

def get_itineraries_collection():
    return get_collection('itineraries')
