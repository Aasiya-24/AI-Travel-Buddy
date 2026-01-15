from datetime import datetime
from bson import ObjectId

class Trip:
    """Trip model for MongoDB"""
    
    @staticmethod
    def create_trip(user_id, destination, start_date, end_date, **kwargs):
        """Create a new trip document"""
        trip_data = {
            'user_id': ObjectId(user_id),
            'destination': destination,
            'start_date': start_date,
            'end_date': end_date,
            'travelers': kwargs.get('travelers', 1),
            'budget': kwargs.get('budget', 'medium'),
            'interests': kwargs.get('interests', []),
            'status': kwargs.get('status', 'planned'),  # planned, ongoing, completed, cancelled
            'itinerary': kwargs.get('itinerary', []),
            'notes': kwargs.get('notes', ''),
            'places_to_visit': kwargs.get('places_to_visit', []),
            'accommodations': kwargs.get('accommodations', []),
            'transportation': kwargs.get('transportation', []),
            'total_cost': kwargs.get('total_cost', 0),
            'is_public': kwargs.get('is_public', False),
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
        
        return trip_data
    
    @staticmethod
    def serialize(trip_doc):
        """Convert MongoDB document to JSON-serializable format"""
        if not trip_doc:
            return None
            
        return {
            'id': str(trip_doc['_id']),
            'user_id': str(trip_doc['user_id']),
            'destination': trip_doc['destination'],
            'start_date': trip_doc['start_date'].isoformat() if isinstance(trip_doc['start_date'], datetime) else trip_doc['start_date'],
            'end_date': trip_doc['end_date'].isoformat() if isinstance(trip_doc['end_date'], datetime) else trip_doc['end_date'],
            'travelers': trip_doc.get('travelers', 1),
            'budget': trip_doc.get('budget', 'medium'),
            'interests': trip_doc.get('interests', []),
            'status': trip_doc.get('status', 'planned'),
            'itinerary': trip_doc.get('itinerary', []),
            'notes': trip_doc.get('notes', ''),
            'places_to_visit': trip_doc.get('places_to_visit', []),
            'accommodations': trip_doc.get('accommodations', []),
            'transportation': trip_doc.get('transportation', []),
            'total_cost': trip_doc.get('total_cost', 0),
            'is_public': trip_doc.get('is_public', False),
            'created_at': trip_doc.get('created_at').isoformat() if trip_doc.get('created_at') else None,
            'updated_at': trip_doc.get('updated_at').isoformat() if trip_doc.get('updated_at') else None
        }
