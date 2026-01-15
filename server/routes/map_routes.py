from flask import Blueprint, request, jsonify, send_file
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import get_collection
from bson import ObjectId
from datetime import datetime
import folium
from geopy.geocoders import Nominatim
from geopy.distance import geodesic
from geopy.exc import GeocoderTimedOut, GeocoderServiceError
import io
import os

bp = Blueprint('maps', __name__)

# Initialize Geopy geocoder
geolocator = Nominatim(user_agent="aasiya_travel_app")

def geocode_with_retry(address, max_retries=3):
    """Geocode with retry logic for reliability"""
    for attempt in range(max_retries):
        try:
            return geolocator.geocode(address)
        except GeocoderTimedOut:
            if attempt == max_retries - 1:
                raise
            continue
    return None

@bp.route('/geocode', methods=['POST'])
def geocode_address():
    """Convert address to coordinates using Geopy + Nominatim (OpenStreetMap)"""
    try:
        data = request.get_json()
        address = data.get('address')
        
        if not address:
            return jsonify({'error': 'Address is required'}), 400
        
        location = geocode_with_retry(address)
        
        if location:
            return jsonify({
                'success': True,
                'address': location.address,
                'latitude': location.latitude,
                'longitude': location.longitude,
                'raw': location.raw
            }), 200
        
        return jsonify({'error': 'Location not found'}), 404
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/reverse-geocode', methods=['POST'])
def reverse_geocode():
    """Convert coordinates to address using Geopy + Nominatim"""
    try:
        data = request.get_json()
        lat = data.get('latitude')
        lng = data.get('longitude')
        
        if lat is None or lng is None:
            return jsonify({'error': 'Latitude and longitude are required'}), 400
        
        location = geolocator.reverse(f"{lat}, {lng}")
        
        if location:
            return jsonify({
                'success': True,
                'address': location.address,
                'latitude': location.latitude,
                'longitude': location.longitude,
                'raw': location.raw
            }), 200
        
        return jsonify({'error': 'Address not found'}), 404
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/calculate-distance', methods=['POST'])
def calculate_distance():
    """Calculate distance between two coordinates using Geopy"""
    try:
        data = request.get_json()
        
        origin = data.get('origin')  # {lat, lng}
        destination = data.get('destination')  # {lat, lng}
        
        if not origin or not destination:
            return jsonify({'error': 'Origin and destination coordinates required'}), 400
        
        coords1 = (origin['lat'], origin['lng'])
        coords2 = (destination['lat'], destination['lng'])
        
        # Calculate distance
        distance_km = geodesic(coords1, coords2).km
        distance_miles = geodesic(coords1, coords2).miles
        
        return jsonify({
            'success': True,
            'distance': {
                'kilometers': round(distance_km, 2),
                'miles': round(distance_miles, 2),
                'meters': round(distance_km * 1000, 2)
            }
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/search-places', methods=['POST'])
def search_places():
    """Search for places using Nominatim (OpenStreetMap)"""
    try:
        data = request.get_json()
        query = data.get('query')
        limit = data.get('limit', 10)
        
        if not query:
            return jsonify({'error': 'Query is required'}), 400
        
        # Search for multiple results
        locations = geolocator.geocode(query, exactly_one=False, limit=limit)
        
        if locations:
            results = []
            for loc in locations:
                results.append({
                    'name': loc.address,
                    'latitude': loc.latitude,
                    'longitude': loc.longitude,
                    'type': loc.raw.get('type', 'unknown'),
                    'importance': loc.raw.get('importance', 0),
                    'display_name': loc.raw.get('display_name', loc.address)
                })
            
            return jsonify({
                'success': True,
                'count': len(results),
                'results': results
            }), 200
        
        return jsonify({'error': 'No places found'}), 404
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/visualize-trip/<trip_id>', methods=['GET'])
@jwt_required()
def visualize_trip_map(trip_id):
    """Generate interactive Folium map for trip itinerary"""
    try:
        current_user_id = get_jwt_identity()
        
        # Get trip from database
        trips_collection = get_collection('trips')
        trip = trips_collection.find_one({
            '_id': ObjectId(trip_id),
            'user_id': ObjectId(current_user_id)
        })
        
        if not trip:
            return jsonify({'error': 'Trip not found'}), 404
        
        # Get itinerary locations
        itinerary = trip.get('itinerary', {})
        days = itinerary.get('days', [])
        
        if not days:
            return jsonify({'error': 'No itinerary found for this trip'}), 404
        
        # Extract coordinates from activities
        locations = []
        for day in days:
            for activity in day.get('activities', []):
                coords = activity.get('coordinates')
                if coords and coords.get('lat') and coords.get('lng'):
                    locations.append({
                        'coords': [coords['lat'], coords['lng']],
                        'name': activity.get('title', 'Activity'),
                        'description': activity.get('description', ''),
                        'day': day.get('day', 1)
                    })
        
        if not locations:
            return jsonify({'error': 'No locations with coordinates found'}), 404
        
        # Create map centered on first location
        center_lat = locations[0]['coords'][0]
        center_lng = locations[0]['coords'][1]
        
        m = folium.Map(
            location=[center_lat, center_lng],
            zoom_start=12,
            tiles='OpenStreetMap'
        )
        
        # Add markers for each location
        colors = ['blue', 'green', 'red', 'purple', 'orange', 'darkred', 'lightred', 'beige', 'darkblue', 'darkgreen']
        
        for idx, location in enumerate(locations):
            color = colors[location['day'] % len(colors)]
            
            folium.Marker(
                location=location['coords'],
                popup=folium.Popup(
                    f"<b>Day {location['day']}</b><br>{location['name']}<br>{location['description'][:100]}",
                    max_width=300
                ),
                tooltip=location['name'],
                icon=folium.Icon(color=color, icon='info-sign')
            ).add_to(m)
        
        # Add route line connecting locations
        coords_list = [loc['coords'] for loc in locations]
        folium.PolyLine(
            coords_list,
            color='red',
            weight=2.5,
            opacity=0.8
        ).add_to(m)
        
        # Add trip title
        trip_title = trip.get('destination', 'Travel Map')
        folium.map.Marker(
            [center_lat, center_lng],
            icon=folium.DivIcon(html=f'<div style="font-size: 16pt; color: black; font-weight: bold;">{trip_title}</div>')
        ).add_to(m)
        
        # Save to HTML
        html_data = io.BytesIO()
        m.save(html_data, close_file=False)
        html_data.seek(0)
        
        return send_file(html_data, mimetype='text/html', as_attachment=False)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/create-route-map', methods=['POST'])
@jwt_required()
def create_route_map():
    """Create custom route map with multiple waypoints using Folium"""
    try:
        data = request.get_json()
        waypoints = data.get('waypoints', [])  # [{name, lat, lng}]
        
        if len(waypoints) < 2:
            return jsonify({'error': 'At least 2 waypoints required'}), 400
        
        # Create map centered on first waypoint
        m = folium.Map(
            location=[waypoints[0]['lat'], waypoints[0]['lng']],
            zoom_start=10,
            tiles='OpenStreetMap'
        )
        
        # Add markers for each waypoint
        for idx, waypoint in enumerate(waypoints):
            folium.Marker(
                location=[waypoint['lat'], waypoint['lng']],
                popup=f"<b>Stop {idx + 1}</b><br>{waypoint.get('name', 'Waypoint')}",
                tooltip=waypoint.get('name', f'Stop {idx + 1}'),
                icon=folium.Icon(
                    color='green' if idx == 0 else ('red' if idx == len(waypoints) - 1 else 'blue'),
                    icon='play' if idx == 0 else ('stop' if idx == len(waypoints) - 1 else 'info-sign')
                )
            ).add_to(m)
        
        # Add route line
        coords = [[wp['lat'], wp['lng']] for wp in waypoints]
        folium.PolyLine(
            coords,
            color='blue',
            weight=3,
            opacity=0.7
        ).add_to(m)
        
        # Calculate total distance
        total_distance = 0
        for i in range(len(waypoints) - 1):
            coords1 = (waypoints[i]['lat'], waypoints[i]['lng'])
            coords2 = (waypoints[i + 1]['lat'], waypoints[i + 1]['lng'])
            total_distance += geodesic(coords1, coords2).km
        
        # Add distance info
        folium.map.Marker(
            [waypoints[0]['lat'], waypoints[0]['lng']],
            icon=folium.DivIcon(
                html=f'<div style="font-size: 12pt; color: black; background: white; padding: 5px; border-radius: 5px;">Total Distance: {round(total_distance, 2)} km</div>'
            )
        ).add_to(m)
        
        # Save to HTML
        html_data = io.BytesIO()
        m.save(html_data, close_file=False)
        html_data.seek(0)
        
        return send_file(html_data, mimetype='text/html', as_attachment=False)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/optimize-route', methods=['POST'])
@jwt_required()
def optimize_route():
    """Optimize multi-city route using nearest neighbor algorithm"""
    try:
        data = request.get_json()
        cities = data.get('cities', [])  # [{name, lat, lng}]
        
        if len(cities) < 2:
            return jsonify({'error': 'At least 2 cities required'}), 400
        
        # Nearest neighbor algorithm
        start = cities[0]
        unvisited = cities[1:]
        optimized = [start]
        
        current = start
        total_distance = 0
        
        while unvisited:
            # Find nearest unvisited city
            nearest = min(unvisited, key=lambda city: geodesic(
                (current['lat'], current['lng']),
                (city['lat'], city['lng'])
            ).km)
            
            distance = geodesic(
                (current['lat'], current['lng']),
                (nearest['lat'], nearest['lng'])
            ).km
            
            total_distance += distance
            optimized.append(nearest)
            unvisited.remove(nearest)
            current = nearest
        
        return jsonify({
            'success': True,
            'original_order': [city['name'] for city in cities],
            'optimized_order': [city['name'] for city in optimized],
            'total_distance_km': round(total_distance, 2),
            'total_distance_miles': round(total_distance * 0.621371, 2),
            'waypoints': optimized
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/area-map', methods=['POST'])
def create_area_map():
    """Create a map for a specific area with radius circle"""
    try:
        data = request.get_json()
        center = data.get('center')  # {lat, lng}
        radius_km = data.get('radius_km', 5)
        title = data.get('title', 'Area Map')
        
        if not center:
            return jsonify({'error': 'Center coordinates required'}), 400
        
        # Create map
        m = folium.Map(
            location=[center['lat'], center['lng']],
            zoom_start=12,
            tiles='OpenStreetMap'
        )
        
        # Add center marker
        folium.Marker(
            location=[center['lat'], center['lng']],
            popup=f"<b>{title}</b>",
            tooltip=title,
            icon=folium.Icon(color='red', icon='star')
        ).add_to(m)
        
        # Add radius circle
        folium.Circle(
            location=[center['lat'], center['lng']],
            radius=radius_km * 1000,  # Convert to meters
            color='blue',
            fill=True,
            fillColor='blue',
            fillOpacity=0.1,
            popup=f"{radius_km} km radius"
        ).add_to(m)
        
        # Save to HTML
        html_data = io.BytesIO()
        m.save(html_data, close_file=False)
        html_data.seek(0)
        
        return send_file(html_data, mimetype='text/html', as_attachment=False)
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
