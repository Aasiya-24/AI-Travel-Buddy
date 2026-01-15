from datetime import datetime
from bson import ObjectId
import bcrypt

class User:
    """User model for MongoDB"""
    
    @staticmethod
    def create_user(email, password, name, **kwargs):
        """Create a new user document"""
        # Hash password
        hashed_password = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
        
        user_data = {
            'email': email.lower(),
            'password': hashed_password,
            'name': name,
            'profile_image': kwargs.get('profile_image', ''),
            'bio': kwargs.get('bio', ''),
            'preferences': kwargs.get('preferences', {
                'interests': [],
                'budget_range': 'medium',
                'travel_style': 'balanced'
            }),
            'trips_count': 0,
            'destinations_visited': [],
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow(),
            'is_active': True,
            'email_verified': False
        }
        
        return user_data
    
    @staticmethod
    def verify_password(plain_password, hashed_password):
        """Verify password against hash"""
        return bcrypt.checkpw(plain_password.encode('utf-8'), hashed_password)
    
    @staticmethod
    def serialize(user_doc):
        """Convert MongoDB document to JSON-serializable format"""
        if not user_doc:
            return None
            
        return {
            'id': str(user_doc['_id']),
            'email': user_doc['email'],
            'name': user_doc['name'],
            'profile_image': user_doc.get('profile_image', ''),
            'bio': user_doc.get('bio', ''),
            'preferences': user_doc.get('preferences', {}),
            'trips_count': user_doc.get('trips_count', 0),
            'destinations_visited': user_doc.get('destinations_visited', []),
            'created_at': user_doc.get('created_at').isoformat() if user_doc.get('created_at') else None,
            'email_verified': user_doc.get('email_verified', False)
        }
