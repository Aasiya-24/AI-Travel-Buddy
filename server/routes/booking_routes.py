from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import get_collection
from bson import ObjectId
from datetime import datetime

bp = Blueprint('bookings', __name__)

@bp.route('/', methods=['GET'])
@jwt_required()
def get_bookings():
    """Get all bookings for current user"""
    try:
        current_user_id = get_jwt_identity()
        bookings_collection = get_collection('bookings')
        
        bookings = list(bookings_collection.find(
            {'user_id': ObjectId(current_user_id)}
        ).sort('created_at', -1))
        
        bookings_response = []
        for booking in bookings:
            bookings_response.append({
                'id': str(booking['_id']),
                'trip_id': str(booking.get('trip_id', '')),
                'type': booking.get('type'),  # flight, hotel, activity
                'name': booking.get('name'),
                'details': booking.get('details', {}),
                'status': booking.get('status', 'pending'),
                'total_cost': booking.get('total_cost', 0),
                'booking_date': booking.get('booking_date').isoformat() if booking.get('booking_date') else None,
                'created_at': booking.get('created_at').isoformat() if booking.get('created_at') else None
            })
        
        return jsonify({
            'bookings': bookings_response,
            'count': len(bookings_response)
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/', methods=['POST'])
@jwt_required()
def create_booking():
    """Create a new booking"""
    try:
        current_user_id = get_jwt_identity()
        data = request.get_json()
        
        required_fields = ['type', 'name', 'details', 'total_cost']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'{field} is required'}), 400
        
        bookings_collection = get_collection('bookings')
        
        booking_doc = {
            'user_id': ObjectId(current_user_id),
            'trip_id': ObjectId(data['trip_id']) if data.get('trip_id') else None,
            'type': data['type'],
            'name': data['name'],
            'details': data['details'],
            'status': 'confirmed',
            'total_cost': float(data['total_cost']),
            'booking_date': datetime.utcnow(),
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
        
        result = bookings_collection.insert_one(booking_doc)
        
        booking_doc['_id'] = result.inserted_id
        
        return jsonify({
            'message': 'Booking created successfully',
            'booking': {
                'id': str(result.inserted_id),
                'type': booking_doc['type'],
                'name': booking_doc['name'],
                'status': booking_doc['status']
            }
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/<booking_id>', methods=['DELETE'])
@jwt_required()
def cancel_booking(booking_id):
    """Cancel a booking"""
    try:
        current_user_id = get_jwt_identity()
        bookings_collection = get_collection('bookings')
        
        booking = bookings_collection.find_one({
            '_id': ObjectId(booking_id),
            'user_id': ObjectId(current_user_id)
        })
        
        if not booking:
            return jsonify({'error': 'Booking not found'}), 404
        
        bookings_collection.update_one(
            {'_id': ObjectId(booking_id)},
            {'$set': {
                'status': 'cancelled',
                'updated_at': datetime.utcnow()
            }}
        )
        
        return jsonify({'message': 'Booking cancelled successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
