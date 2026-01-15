from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import get_collection
from bson import ObjectId
from datetime import datetime

bp = Blueprint('reviews', __name__)

@bp.route('/destination/<destination_id>', methods=['GET'])
def get_destination_reviews(destination_id):
    """Get all reviews for a destination"""
    try:
        reviews_collection = get_collection('reviews')
        
        reviews = list(reviews_collection.find(
            {'destination_id': ObjectId(destination_id)}
        ).sort('created_at', -1))
        
        reviews_response = []
        for review in reviews:
            reviews_response.append({
                'id': str(review['_id']),
                'user_name': review.get('user_name', 'Anonymous'),
                'rating': review.get('rating', 0),
                'comment': review.get('comment', ''),
                'helpful_count': review.get('helpful_count', 0),
                'created_at': review.get('created_at').isoformat() if review.get('created_at') else None
            })
        
        # Calculate average rating
        if reviews_response:
            avg_rating = sum(r['rating'] for r in reviews_response) / len(reviews_response)
        else:
            avg_rating = 0
        
        return jsonify({
            'reviews': reviews_response,
            'count': len(reviews_response),
            'average_rating': round(avg_rating, 1)
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/', methods=['POST'])
@jwt_required()
def create_review():
    """Create a new review"""
    try:
        current_user_id = get_jwt_identity()
        data = request.get_json()
        
        required_fields = ['destination_id', 'rating', 'comment']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'{field} is required'}), 400
        
        # Validate rating
        rating = int(data['rating'])
        if rating < 1 or rating > 5:
            return jsonify({'error': 'Rating must be between 1 and 5'}), 400
        
        # Get user info
        from database import get_users_collection
        users_collection = get_users_collection()
        user = users_collection.find_one({'_id': ObjectId(current_user_id)})
        
        reviews_collection = get_collection('reviews')
        
        review_doc = {
            'user_id': ObjectId(current_user_id),
            'user_name': user.get('name', 'Anonymous'),
            'destination_id': ObjectId(data['destination_id']),
            'rating': rating,
            'comment': data['comment'],
            'photos': data.get('photos', []),
            'helpful_count': 0,
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
        
        result = reviews_collection.insert_one(review_doc)
        
        # Update destination rating
        from database import get_destinations_collection
        destinations_collection = get_destinations_collection()
        
        all_reviews = list(reviews_collection.find({'destination_id': ObjectId(data['destination_id'])}))
        if all_reviews:
            avg_rating = sum(r['rating'] for r in all_reviews) / len(all_reviews)
            destinations_collection.update_one(
                {'_id': ObjectId(data['destination_id'])},
                {'$set': {
                    'rating': round(avg_rating, 1),
                    'reviews_count': len(all_reviews)
                }}
            )
        
        return jsonify({
            'message': 'Review created successfully',
            'review_id': str(result.inserted_id)
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/<review_id>/helpful', methods=['POST'])
@jwt_required()
def mark_helpful(review_id):
    """Mark review as helpful"""
    try:
        reviews_collection = get_collection('reviews')
        
        result = reviews_collection.update_one(
            {'_id': ObjectId(review_id)},
            {'$inc': {'helpful_count': 1}}
        )
        
        if result.modified_count == 0:
            return jsonify({'error': 'Review not found'}), 404
        
        return jsonify({'message': 'Review marked as helpful'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
