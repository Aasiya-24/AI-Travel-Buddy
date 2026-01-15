import os
from datetime import timedelta

class Config:
    """Base configuration"""
    SECRET_KEY = os.getenv('SECRET_KEY', 'dev-secret-key')
    
    # MongoDB URI - ensure database name is included
    mongo_uri = os.getenv('MONGO_URI')
    # If Atlas URI doesn't have database name, append it
    if 'mongodb+srv' in mongo_uri and '?appName' in mongo_uri and '/?' in mongo_uri:
        mongo_uri = mongo_uri.replace('/?', '/aasiya_travel?')
    elif 'mongodb+srv' in mongo_uri and not mongo_uri.split('@')[1].split('?')[0].count('/'):
        # Add database name before query parameters
        parts = mongo_uri.split('?')
        mongo_uri = parts[0].rstrip('/') + '/aasiya_travel?' + parts[1] if len(parts) > 1 else parts[0] + '/aasiya_travel'
    
    MONGO_URI = mongo_uri
    
    # JWT Configuration
    JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY', 'jwt-secret-key')
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(seconds=int(os.getenv('JWT_ACCESS_TOKEN_EXPIRES', 3600)))
    JWT_REFRESH_TOKEN_EXPIRES = timedelta(seconds=int(os.getenv('JWT_REFRESH_TOKEN_EXPIRES', 2592000)))
    
    # API Keys
    OPENAI_API_KEY = os.getenv('OPENAI_API_KEY', '')
    GOOGLE_PLACES_API_KEY = os.getenv('GOOGLE_PLACES_API_KEY', '')
    
    # CORS
    FRONTEND_URL = os.getenv('FRONTEND_URL', 'http://localhost:3000')

class DevelopmentConfig(Config):
    """Development configuration"""
    DEBUG = True
    TESTING = False

class ProductionConfig(Config):
    """Production configuration"""
    DEBUG = False
    TESTING = False

class TestingConfig(Config):
    """Testing configuration"""
    DEBUG = True
    TESTING = True
    MONGO_URI = 'mongodb://localhost:27017/aasiya_travel_test'

# Config dictionary
config = {
    'development': DevelopmentConfig,
    'production': ProductionConfig,
    'testing': TestingConfig,
    'default': DevelopmentConfig
}
