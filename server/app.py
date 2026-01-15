from flask import Flask
from flask_cors import CORS
from dotenv import load_dotenv
import os

# Load environment variables
load_dotenv()

# Initialize Flask app
app = Flask(__name__)

# Configure CORS - Allow frontend to communicate
CORS(app, resources={
    r"/api/*": {
        "origins": os.getenv("FRONTEND_URL", "http://localhost:3000"),
        "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        "allow_headers": ["Content-Type", "Authorization"]
    }
})

# Configure app
app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'your-secret-key-change-in-production')
app.config['MONGO_URI'] = os.getenv('MONGO_URI', 'mongodb://localhost:27017/aasiya_travel')

# Import routes after app initialization
from routes import (
    auth_routes, 
    trip_routes, 
    destination_routes, 
    user_routes,
    ai_routes,
    booking_routes,
    review_routes,
    social_routes,
    analytics_routes,
    map_routes
)

# Initialize JWT
from utils.jwt_utils import init_jwt
init_jwt(app)

# Initialize database
from database import init_db
init_db(app)

# Register blueprints
app.register_blueprint(auth_routes.bp, url_prefix='/api/auth')
app.register_blueprint(trip_routes.bp, url_prefix='/api/trips')
app.register_blueprint(destination_routes.bp, url_prefix='/api/destinations')
app.register_blueprint(user_routes.bp, url_prefix='/api/users')
app.register_blueprint(ai_routes.bp, url_prefix='/api/ai')
app.register_blueprint(booking_routes.bp, url_prefix='/api/bookings')
app.register_blueprint(review_routes.bp, url_prefix='/api/reviews')
app.register_blueprint(social_routes.bp, url_prefix='/api/social')
app.register_blueprint(analytics_routes.bp, url_prefix='/api/analytics')
app.register_blueprint(map_routes.bp, url_prefix='/api/maps')

# Health check endpoint
@app.route('/api/health', methods=['GET'])
def health_check():
    return {'status': 'ok', 'message': 'Aasiya Travel API is running'}, 200

# Root endpoint
@app.route('/', methods=['GET'])
def root():
    return {
        'message': 'Welcome to Aasiya Travel API',
        'version': '2.0.0',
        'features': [
            'AI-Powered Itinerary Generation',
            'Smart Recommendations',
            'Social Travel Network',
            'Booking Management',
            'Reviews & Ratings'
        ],
        'endpoints': {
            'health': '/api/health',
            'auth': '/api/auth',
            'trips': '/api/trips',
            'destinations': '/api/destinations',
            'users': '/api/users',
            'ai': '/api/ai',
            'bookings': '/api/bookings',
            'reviews': '/api/reviews',
            'social': '/api/social',
            'analytics': '/api/analytics',
            'maps': '/api/maps',
           'analytics': '/api/analytics'
        }
    }, 200

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    debug = os.getenv('FLASK_ENV', 'development') == 'development'
    app.run(host='0.0.0.0', port=port, debug=debug)
