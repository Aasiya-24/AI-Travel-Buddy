"""
Seed database with sample destinations
Run this script to populate the database with initial data
"""

import sys
import os

# Add parent directory to path to import modules
sys.path.append(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from pymongo import MongoClient
from dotenv import load_dotenv
from models.destination import Destination

# Load environment variables
load_dotenv()

def get_db_connection():
    """Get MongoDB connection"""
    mongo_uri = os.getenv('MONGO_URI', 'mongodb://localhost:27017/aasiya_travel')
    client = MongoClient(mongo_uri)
    # Use a default database name since Atlas URI doesn't include one
    db_name = 'aasiya_travel'
    return client[db_name]

def seed_destinations():
    """Seed sample destinations"""
    db = get_db_connection()
    destinations_collection = db['destinations']
    
    # Check if destinations already exist
    if destinations_collection.count_documents({}) > 0:
        print("Destinations already exist. Skipping seed.")
        return
    
    sample_destinations = [
        {
            'name': 'Kyoto',
            'country': 'Japan',
            'description': 'Ancient temples, traditional gardens, and rich cultural heritage make Kyoto a must-visit destination.',
            'image_url': '/places/Kyoto.avif',
            'category': 'cultural',
            'price_range': 'high',
            'rating': 4.8,
            'reviews_count': 1250,
            'coordinates': {'lat': 35.0116, 'lng': 135.7681},
            'best_time_to_visit': ['March-May', 'October-November'],
            'popular_activities': ['Temple visits', 'Tea ceremonies', 'Bamboo forest walks', 'Traditional dining'],
            'tags': ['Culture', 'Nature', 'History', 'Photography'],
            'featured': True
        },
        {
            'name': 'Santorini',
            'country': 'Greece',
            'description': 'Stunning white-washed buildings, blue-domed churches, and breathtaking sunsets over the Aegean Sea.',
            'image_url': '/places/Santorini.avif',
            'category': 'beach',
            'price_range': 'luxury',
            'rating': 4.9,
            'reviews_count': 2100,
            'coordinates': {'lat': 36.3932, 'lng': 25.4615},
            'best_time_to_visit': ['April-June', 'September-October'],
            'popular_activities': ['Beach lounging', 'Wine tasting', 'Sunset watching', 'Island hopping'],
            'tags': ['Beach', 'Luxury', 'Romance', 'Photography'],
            'featured': True
        },
        {
            'name': 'Bali',
            'country': 'Indonesia',
            'description': 'Tropical paradise with lush rice terraces, ancient temples, pristine beaches, and vibrant culture.',
            'image_url': '/places/Bali.avif',
            'category': 'beach',
            'price_range': 'medium',
            'rating': 4.7,
            'reviews_count': 3500,
            'coordinates': {'lat': -8.3405, 'lng': 115.0920},
            'best_time_to_visit': ['April-October'],
            'popular_activities': ['Surfing', 'Temple visits', 'Yoga retreats', 'Rice terrace tours'],
            'tags': ['Tropical', 'Relax', 'Adventure', 'Culture'],
            'featured': True
        },
        {
            'name': 'Paris',
            'country': 'France',
            'description': 'The City of Light offers world-class museums, iconic landmarks, and exquisite cuisine.',
            'image_url': '/places/Paris.jpg',
            'category': 'city',
            'price_range': 'high',
            'rating': 4.8,
            'reviews_count': 4200,
            'coordinates': {'lat': 48.8566, 'lng': 2.3522},
            'best_time_to_visit': ['April-June', 'September-October'],
            'popular_activities': ['Museum visits', 'Fine dining', 'Shopping', 'Architecture tours'],
            'tags': ['City', 'Romance', 'Culture', 'History'],
            'featured': True
        },
        {
            'name': 'Dubai',
            'country': 'UAE',
            'description': 'Modern metropolis with futuristic architecture, luxury shopping, and desert adventures.',
            'image_url': '',
            'category': 'city',
            'price_range': 'luxury',
            'rating': 4.6,
            'reviews_count': 1800,
            'coordinates': {'lat': 25.2048, 'lng': 55.2708},
            'best_time_to_visit': ['November-March'],
            'popular_activities': ['Shopping', 'Desert safari', 'Skyscraper visits', 'Beach clubs'],
            'tags': ['Luxury', 'Modern', 'Shopping', 'Adventure'],
            'featured': False
        },
        {
            'name': 'Machu Picchu',
            'country': 'Peru',
            'description': 'Ancient Incan citadel set high in the Andes Mountains, offering breathtaking views and history.',
            'image_url': '',
            'category': 'mountain',
            'price_range': 'medium',
            'rating': 4.9,
            'reviews_count': 2800,
            'coordinates': {'lat': -13.1631, 'lng': -72.5450},
            'best_time_to_visit': ['April-October'],
            'popular_activities': ['Hiking', 'Historical tours', 'Photography', 'Cultural experiences'],
            'tags': ['Adventure', 'History', 'Nature', 'Hiking'],
            'featured': True
        }
    ]
    
    # Create destination documents
    destinations = [Destination.create_destination(**dest) for dest in sample_destinations]
    
    # Insert into database
    result = destinations_collection.insert_many(destinations)
    
    print(f"Successfully seeded {len(result.inserted_ids)} destinations!")
    return result.inserted_ids

if __name__ == '__main__':
    print("Seeding database...")
    seed_destinations()
    print("Database seeding complete!")
