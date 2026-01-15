from datetime import datetime

class Destination:
    """Destination model for MongoDB"""
    
    @staticmethod
    def create_destination(name, country, **kwargs):
        """Create a new destination document"""
        destination_data = {
            'name': name,
            'country': country,
            'description': kwargs.get('description', ''),
            'image_url': kwargs.get('image_url', ''),
            'category': kwargs.get('category', 'general'),  # beach, mountain, city, cultural, adventure
            'price_range': kwargs.get('price_range', 'medium'),  # low, medium, high, luxury
            'rating': kwargs.get('rating', 0.0),
            'reviews_count': kwargs.get('reviews_count', 0),
            'coordinates': kwargs.get('coordinates', {'lat': 0, 'lng': 0}),
            'best_time_to_visit': kwargs.get('best_time_to_visit', []),
            'popular_activities': kwargs.get('popular_activities', []),
            'tags': kwargs.get('tags', []),
            'featured': kwargs.get('featured', False),
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
        
        return destination_data
    
    @staticmethod
    def serialize(dest_doc):
        """Convert MongoDB document to JSON-serializable format"""
        if not dest_doc:
            return None
            
        return {
            'id': str(dest_doc['_id']),
            'name': dest_doc['name'],
            'country': dest_doc['country'],
            'description': dest_doc.get('description', ''),
            'image_url': dest_doc.get('image_url', ''),
            'category': dest_doc.get('category', 'general'),
            'price_range': dest_doc.get('price_range', 'medium'),
            'rating': dest_doc.get('rating', 0.0),
            'reviews_count': dest_doc.get('reviews_count', 0),
            'coordinates': dest_doc.get('coordinates', {}),
            'best_time_to_visit': dest_doc.get('best_time_to_visit', []),
            'popular_activities': dest_doc.get('popular_activities', []),
            'tags': dest_doc.get('tags', []),
            'featured': dest_doc.get('featured', False),
            'created_at': dest_doc.get('created_at').isoformat() if dest_doc.get('created_at') else None,
            'updated_at': dest_doc.get('updated_at').isoformat() if dest_doc.get('updated_at') else None
        }
