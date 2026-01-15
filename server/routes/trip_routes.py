from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import get_trips_collection, get_users_collection
from models.trip import Trip
from bson import ObjectId
from datetime import datetime

bp = Blueprint('trips', __name__)

@bp.route('/', methods=['GET'])
@jwt_required()
def get_trips():
    """Get all trips for current user"""
    try:
        current_user_id = get_jwt_identity()
        trips_collection = get_trips_collection()
        
        # Get query parameters for filtering
        status = request.args.get('status')
        
        query = {'user_id': ObjectId(current_user_id)}
        if status:
            query['status'] = status
        
        trips = list(trips_collection.find(query).sort('created_at', -1))
        trips_response = [Trip.serialize(trip) for trip in trips]
        
        return jsonify({
            'trips': trips_response,
            'count': len(trips_response)
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/<trip_id>', methods=['GET'])
@jwt_required()
def get_trip(trip_id):
    """Get a specific trip"""
    try:
        current_user_id = get_jwt_identity()
        trips_collection = get_trips_collection()
        
        trip = trips_collection.find_one({
            '_id': ObjectId(trip_id),
            'user_id': ObjectId(current_user_id)
        })
        
        if not trip:
            return jsonify({'error': 'Trip not found'}), 404
        
        trip_response = Trip.serialize(trip)
        
        return jsonify({'trip': trip_response}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/', methods=['POST'])
@jwt_required()
def create_trip():
    """Create a new trip"""
    try:
        current_user_id = get_jwt_identity()
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['destination', 'start_date', 'end_date']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'{field} is required'}), 400
        
        # Parse dates
        start_date = datetime.fromisoformat(data['start_date'].replace('Z', '+00:00'))
        end_date = datetime.fromisoformat(data['end_date'].replace('Z', '+00:00'))
        
        if end_date < start_date:
            return jsonify({'error': 'End date must be after start date'}), 400
        
        # Create trip
        trip_data = Trip.create_trip(
            user_id=current_user_id,
            destination=data['destination'],
            start_date=start_date,
            end_date=end_date,
            travelers=data.get('travelers', 1),
            budget=data.get('budget', 'medium'),
            interests=data.get('interests', []),
            notes=data.get('notes', '')
        )
        
        trips_collection = get_trips_collection()
        result = trips_collection.insert_one(trip_data)
        
        # Update user's trip count
        users_collection = get_users_collection()
        users_collection.update_one(
            {'_id': ObjectId(current_user_id)},
            {'$inc': {'trips_count': 1}}
        )
        
        # Get created trip
        created_trip = trips_collection.find_one({'_id': result.inserted_id})
        trip_response = Trip.serialize(created_trip)
        
        return jsonify({
            'message': 'Trip created successfully',
            'trip': trip_response
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/<trip_id>', methods=['PUT'])
@jwt_required()
def update_trip(trip_id):
    """Update a trip"""
    try:
        current_user_id = get_jwt_identity()
        data = request.get_json()
        trips_collection = get_trips_collection()
        
        # Check if trip exists and belongs to user
        trip = trips_collection.find_one({
            '_id': ObjectId(trip_id),
            'user_id': ObjectId(current_user_id)
        })
        
        if not trip:
            return jsonify({'error': 'Trip not found'}), 404
        
        # Prepare update data
        update_data = {'updated_at': datetime.utcnow()}
        
        # Update allowed fields
        allowed_fields = ['destination', 'travelers', 'budget', 'interests', 'status', 'notes', 'itinerary', 'places_to_visit', 'accommodations', 'transportation', 'total_cost']
        
        for field in allowed_fields:
            if field in data:
                update_data[field] = data[field]
        
        # Update dates if provided
        if 'start_date' in data:
            update_data['start_date'] = datetime.fromisoformat(data['start_date'].replace('Z', '+00:00'))
        if 'end_date' in data:
            update_data['end_date'] = datetime.fromisoformat(data['end_date'].replace('Z', '+00:00'))
        
        # Update trip
        trips_collection.update_one(
            {'_id': ObjectId(trip_id)},
            {'$set': update_data}
        )
        
        # Get updated trip
        updated_trip = trips_collection.find_one({'_id': ObjectId(trip_id)})
        trip_response = Trip.serialize(updated_trip)
        
        return jsonify({
            'message': 'Trip updated successfully',
            'trip': trip_response
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/<trip_id>', methods=['DELETE'])
@jwt_required()
def delete_trip(trip_id):
    """Delete a trip"""
    try:
        current_user_id = get_jwt_identity()
        trips_collection = get_trips_collection()
        
        # Check if trip exists and belongs to user
        trip = trips_collection.find_one({
            '_id': ObjectId(trip_id),
            'user_id': ObjectId(current_user_id)
        })
        
        if not trip:
            return jsonify({'error': 'Trip not found'}), 404
        
        # Delete trip
        trips_collection.delete_one({'_id': ObjectId(trip_id)})
        
        # Update user's trip count
        users_collection = get_users_collection()
        users_collection.update_one(
            {'_id': ObjectId(current_user_id)},
            {'$inc': {'trips_count': -1}}
        )
        
        return jsonify({'message': 'Trip deleted successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/stats', methods=['GET'])
@jwt_required()
def get_trip_stats():
    """Get trip statistics for current user"""
    try:
        current_user_id = get_jwt_identity()
        trips_collection = get_trips_collection()
        
        # Get all trips
        all_trips = list(trips_collection.find({'user_id': ObjectId(current_user_id)}))
        
        # Calculate statistics
        total_trips = len(all_trips)
        upcoming_trips = len([t for t in all_trips if t.get('status') == 'planned'])
        completed_trips = len([t for t in all_trips if t.get('status') == 'completed'])
        ongoing_trips = len([t for t in all_trips if t.get('status') == 'ongoing'])
        
        # Get unique destinations
        destinations = set([t.get('destination', '') for t in all_trips])
        total_destinations = len(destinations)
        
        return jsonify({
            'total_trips': total_trips,
            'upcoming_trips': upcoming_trips,
            'completed_trips': completed_trips,
            'ongoing_trips': ongoing_trips,
            'total_destinations': total_destinations
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
