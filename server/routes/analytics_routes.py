from flask import Blueprint, request, jsonify
from database import get_collection
from datetime import datetime, timedelta
from bson import ObjectId

bp = Blueprint('analytics', __name__)

@bp.route('/dashboard', methods=['GET'])
def get_dashboard_stats():
    """Get overall platform statistics"""
    try:
        from database import get_users_collection, get_trips_collection, get_destinations_collection
        
        users_collection = get_users_collection()
        trips_collection = get_trips_collection()
        destinations_collection = get_destinations_collection()
        
        # Basic stats
        total_users = users_collection.count_documents({})
        total_trips = trips_collection.count_documents({})
        total_destinations = destinations_collection.count_documents({})
        
        # Active users (logged in last 30 days)
        thirty_days_ago = datetime.utcnow() - timedelta(days=30)
        active_users = users_collection.count_documents({
            'last_login': {'$gte': thirty_days_ago}
        })
        
        # Trip stats by status
        planned_trips = trips_collection.count_documents({'status': 'planned'})
        ongoing_trips = trips_collection.count_documents({'status': 'ongoing'})
        completed_trips = trips_collection.count_documents({'status': 'completed'})
        
        # Popular destinations
        pipeline = [
            {'$group': {
                '_id': '$destination',
                'count': {'$sum': 1}
            }},
            {'$sort': {'count': -1}},
            {'$limit': 10}
        ]
        popular_destinations = list(trips_collection.aggregate(pipeline))
        
        return jsonify({
            'total_users': total_users,
            'active_users': active_users,
            'total_trips': total_trips,
            'total_destinations': total_destinations,
            'trip_stats': {
                'planned': planned_trips,
                'ongoing': ongoing_trips,
                'completed': completed_trips
            },
            'popular_destinations': [
                {'name': dest['_id'], 'trips': dest['count']}
                for dest in popular_destinations
            ]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/trends', methods=['GET'])
def get_travel_trends():
    """Get travel trends and insights"""
    try:
        from database import get_trips_collection
        trips_collection = get_trips_collection()
        
        # Trips created per month (last 6 months)
        six_months_ago = datetime.utcnow() - timedelta(days=180)
        
        pipeline = [
            {'$match': {'created_at': {'$gte': six_months_ago}}},
            {'$group': {
                '_id': {
                    'year': {'$year': '$created_at'},
                    'month': {'$month': '$created_at'}
                },
                'count': {'$sum': 1}
            }},
            {'$sort': {'_id.year': 1, '_id.month': 1}}
        ]
        
        monthly_trips = list(trips_collection.aggregate(pipeline))
        
        # Most popular budget ranges
        budget_pipeline = [
            {'$group': {
                '_id': '$budget',
                'count': {'$sum': 1}
            }},
            {'$sort': {'count': -1}}
        ]
        
        budget_trends = list(trips_collection.aggregate(budget_pipeline))
        
        # Most popular interests
        interest_pipeline = [
            {'$unwind': '$interests'},
            {'$group': {
                '_id': '$interests',
                'count': {'$sum': 1}
            }},
            {'$sort': {'count': -1}},
            {'$limit': 10}
        ]
        
        interest_trends = list(trips_collection.aggregate(interest_pipeline))
        
        return jsonify({
            'monthly_trips': [
                {
                    'month': f"{m['_id']['year']}-{m['_id']['month']:02d}",
                    'count': m['count']
                }
                for m in monthly_trips
            ],
            'budget_distribution': [
                {'budget': b['_id'], 'count': b['count']}
                for b in budget_trends
            ],
            'popular_interests': [
                {'interest': i['_id'], 'count': i['count']}
                for i in interest_trends
            ]
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
