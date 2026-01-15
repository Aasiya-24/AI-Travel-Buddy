from flask import Blueprint, request, jsonify
from database import get_destinations_collection
from models.destination import Destination
from bson import ObjectId

bp = Blueprint('destinations', __name__)

@bp.route('/', methods=['GET'])
def get_destinations():
    """Get all destinations with optional filtering"""
    try:
        destinations_collection = get_destinations_collection()
        
        # Get query parameters
        category = request.args.get('category')
        price_range = request.args.get('price_range')
        featured = request.args.get('featured')
        search = request.args.get('search')
        limit = int(request.args.get('limit', 50))
        skip = int(request.args.get('skip', 0))
        
        # Build query
        query = {}
        if category:
            query['category'] = category
        if price_range:
            query['price_range'] = price_range
        if featured:
            query['featured'] = featured.lower() == 'true'
        if search:
            query['$or'] = [
                {'name': {'$regex': search, '$options': 'i'}},
                {'country': {'$regex': search, '$options': 'i'}},
                {'description': {'$regex': search, '$options': 'i'}}
            ]
        
        # Get destinations
        destinations = list(
            destinations_collection
            .find(query)
            .sort('rating', -1)
            .skip(skip)
            .limit(limit)
        )
        
        destinations_response = [Destination.serialize(dest) for dest in destinations]
        
        # Get total count
        total_count = destinations_collection.count_documents(query)
        
        return jsonify({
            'destinations': destinations_response,
            'count': len(destinations_response),
            'total': total_count,
            'skip': skip,
            'limit': limit
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/<destination_id>', methods=['GET'])
def get_destination(destination_id):
    """Get a specific destination"""
    try:
        destinations_collection = get_destinations_collection()
        
        destination = destinations_collection.find_one({'_id': ObjectId(destination_id)})
        
        if not destination:
            return jsonify({'error': 'Destination not found'}), 404
        
        destination_response = Destination.serialize(destination)
        
        return jsonify({'destination': destination_response}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/featured', methods=['GET'])
def get_featured_destinations():
    """Get featured destinations"""
    try:
        destinations_collection = get_destinations_collection()
        limit = int(request.args.get('limit', 10))
        
        destinations = list(
            destinations_collection
            .find({'featured': True})
            .sort('rating', -1)
            .limit(limit)
        )
        
        destinations_response = [Destination.serialize(dest) for dest in destinations]
        
        return jsonify({
            'destinations': destinations_response,
            'count': len(destinations_response)
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/categories', methods=['GET'])
def get_categories():
    """Get all unique categories"""
    try:
        destinations_collection = get_destinations_collection()
        
        categories = destinations_collection.distinct('category')
        
        return jsonify({
            'categories': categories,
            'count': len(categories)
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/search', methods=['POST'])
def search_destinations():
    """Advanced destination search"""
    try:
        data = request.get_json()
        destinations_collection = get_destinations_collection()
        
        query = {}
        
        # Search by text
        if data.get('query'):
            query['$or'] = [
                {'name': {'$regex': data['query'], '$options': 'i'}},
                {'country': {'$regex': data['query'], '$options': 'i'}},
                {'description': {'$regex': data['query'], '$options': 'i'}},
                {'tags': {'$in': [data['query']]}}
            ]
        
        # Filter by categories
        if data.get('categories'):
            query['category'] = {'$in': data['categories']}
        
        # Filter by price range
        if data.get('price_ranges'):
            query['price_range'] = {'$in': data['price_ranges']}
        
        # Filter by rating
        if data.get('min_rating'):
            query['rating'] = {'$gte': float(data['min_rating'])}
        
        # Get destinations
        destinations = list(
            destinations_collection
            .find(query)
            .sort('rating', -1)
            .limit(50)
        )
        
        destinations_response = [Destination.serialize(dest) for dest in destinations]
        
        return jsonify({
            'destinations': destinations_response,
            'count': len(destinations_response)
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
