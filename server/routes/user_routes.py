from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import get_users_collection
from models.user import User
from bson import ObjectId
from datetime import datetime

bp = Blueprint('users', __name__)

@bp.route('/profile', methods=['GET'])
@jwt_required()
def get_profile():
    """Get current user profile"""
    try:
        current_user_id = get_jwt_identity()
        users_collection = get_users_collection()
        
        user = users_collection.find_one({'_id': ObjectId(current_user_id)})
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        user_response = User.serialize(user)
        
        return jsonify({'user': user_response}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/profile', methods=['PUT'])
@jwt_required()
def update_profile():
    """Update current user profile"""
    try:
        current_user_id = get_jwt_identity()
        data = request.get_json()
        users_collection = get_users_collection()
        
        # Prepare update data
        update_data = {'updated_at': datetime.utcnow()}
        
        # Update allowed fields
        allowed_fields = ['name', 'bio', 'profile_image', 'preferences']
        
        for field in allowed_fields:
            if field in data:
                update_data[field] = data[field]
        
        # Update user
        users_collection.update_one(
            {'_id': ObjectId(current_user_id)},
            {'$set': update_data}
        )
        
        # Get updated user
        updated_user = users_collection.find_one({'_id': ObjectId(current_user_id)})
        user_response = User.serialize(updated_user)
        
        return jsonify({
            'message': 'Profile updated successfully',
            'user': user_response
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/preferences', methods=['PUT'])
@jwt_required()
def update_preferences():
    """Update user travel preferences"""
    try:
        current_user_id = get_jwt_identity()
        data = request.get_json()
        users_collection = get_users_collection()
        
        preferences = {
            'interests': data.get('interests', []),
            'budget_range': data.get('budget_range', 'medium'),
            'travel_style': data.get('travel_style', 'balanced')
        }
        
        # Update preferences
        users_collection.update_one(
            {'_id': ObjectId(current_user_id)},
            {'$set': {
                'preferences': preferences,
                'updated_at': datetime.utcnow()
            }}
        )
        
        # Get updated user
        updated_user = users_collection.find_one({'_id': ObjectId(current_user_id)})
        user_response = User.serialize(updated_user)
        
        return jsonify({
            'message': 'Preferences updated successfully',
            'user': user_response
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/change-password', methods=['POST'])
@jwt_required()
def change_password():
    """Change user password"""
    try:
        current_user_id = get_jwt_identity()
        data = request.get_json()
        users_collection = get_users_collection()
        
        current_password = data.get('current_password')
        new_password = data.get('new_password')
        
        if not current_password or not new_password:
            return jsonify({'error': 'Current password and new password are required'}), 400
        
        # Get user
        user = users_collection.find_one({'_id': ObjectId(current_user_id)})
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        # Verify current password
        if not User.verify_password(current_password, user['password']):
            return jsonify({'error': 'Current password is incorrect'}), 401
        
        # Validate new password
        if len(new_password) < 6:
            return jsonify({'error': 'New password must be at least 6 characters'}), 400
        
        # Hash new password
        import bcrypt
        hashed_password = bcrypt.hashpw(new_password.encode('utf-8'), bcrypt.gensalt())
        
        # Update password
        users_collection.update_one(
            {'_id': ObjectId(current_user_id)},
            {'$set': {
                'password': hashed_password,
                'updated_at': datetime.utcnow()
            }}
        )
        
        return jsonify({'message': 'Password changed successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/delete-account', methods=['DELETE'])
@jwt_required()
def delete_account():
    """Delete user account"""
    try:
        current_user_id = get_jwt_identity()
        data = request.get_json()
        users_collection = get_users_collection()
        
        password = data.get('password')
        
        if not password:
            return jsonify({'error': 'Password is required to delete account'}), 400
        
        # Get user
        user = users_collection.find_one({'_id': ObjectId(current_user_id)})
        
        if not user:
            return jsonify({'error': 'User not found'}), 404
        
        # Verify password
        if not User.verify_password(password, user['password']):
            return jsonify({'error': 'Incorrect password'}), 401
        
        # Delete user's trips
        from database import get_trips_collection
        trips_collection = get_trips_collection()
        trips_collection.delete_many({'user_id': ObjectId(current_user_id)})
        
        # Delete user
        users_collection.delete_one({'_id': ObjectId(current_user_id)})
        
        return jsonify({'message': 'Account deleted successfully'}), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
