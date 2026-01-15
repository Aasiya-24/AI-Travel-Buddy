from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import get_collection, get_users_collection
from bson import ObjectId
from datetime import datetime

bp = Blueprint('social', __name__)

@bp.route('/follow/<user_id>', methods=['POST'])
@jwt_required()
def follow_user(user_id):
    """Follow another user"""
    try:
        current_user_id = get_jwt_identity()
        
        if current_user_id == user_id:
            return jsonify({'error': 'Cannot follow yourself'}), 400
        
        users_collection = get_users_collection()
        
        # Check if user exists
        target_user = users_collection.find_one({'_id': ObjectId(user_id)})
        if not target_user:
            return jsonify({'error': 'User not found'}), 404
        
        # Add to following list
        users_collection.update_one(
            {'_id': ObjectId(current_user_id)},
            {'$addToSet': {'following': ObjectId(user_id)}}
        )
        
        # Add to followers list
        users_collection.update_one(
            {'_id': ObjectId(user_id)},
            {'$addToSet': {'followers': ObjectId(current_user_id)}}
        )
        
        return jsonify({'message': 'User followed successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/unfollow/<user_id>', methods=['POST'])
@jwt_required()
def unfollow_user(user_id):
    """Unfollow a user"""
    try:
        current_user_id = get_jwt_identity()
        users_collection = get_users_collection()
        
        # Remove from following list
        users_collection.update_one(
            {'_id': ObjectId(current_user_id)},
            {'$pull': {'following': ObjectId(user_id)}}
        )
        
        # Remove from followers list
        users_collection.update_one(
            {'_id': ObjectId(user_id)},
            {'$pull': {'followers': ObjectId(current_user_id)}}
        )
        
        return jsonify({'message': 'User unfollowed successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/feed', methods=['GET'])
@jwt_required()
def get_feed():
    """Get social feed of followed users' trips"""
    try:
        current_user_id = get_jwt_identity()
        users_collection = get_users_collection()
        
        # Get current user's following list
        current_user = users_collection.find_one({'_id': ObjectId(current_user_id)})
        following = current_user.get('following', [])
        
        # Get public trips from followed users
        from database import get_trips_collection
        trips_collection = get_trips_collection()
        
        feed_trips = list(trips_collection.find({
            'user_id': {'$in': following},
            'is_public': True
        }).sort('created_at', -1).limit(50))
        
        feed_response = []
        for trip in feed_trips:
            user = users_collection.find_one({'_id': trip['user_id']})
            feed_response.append({
                'trip_id': str(trip['_id']),
                'user_name': user.get('name', 'User'),
                'user_id': str(trip['user_id']),
                'destination': trip.get('destination'),
                'start_date': trip.get('start_date').isoformat() if trip.get('start_date') else None,
                'status': trip.get('status'),
                'created_at': trip.get('created_at').isoformat() if trip.get('created_at') else None
            })
        
        return jsonify({
            'feed': feed_response,
            'count': len(feed_response)
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/share-trip/<trip_id>', methods=['POST'])
@jwt_required()
def share_trip(trip_id):
    """Make trip public/shareable"""
    try:
        current_user_id = get_jwt_identity()
        from database import get_trips_collection
        trips_collection = get_trips_collection()
        
        trip = trips_collection.find_one({
            '_id': ObjectId(trip_id),
            'user_id': ObjectId(current_user_id)
        })
        
        if not trip:
            return jsonify({'error': 'Trip not found'}), 404
        
        trips_collection.update_one(
            {'_id': ObjectId(trip_id)},
            {'$set': {'is_public': True, 'updated_at': datetime.utcnow()}}
        )
        
        return jsonify({
            'message': 'Trip is now public',
            'share_url': f'/trips/{trip_id}'
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
