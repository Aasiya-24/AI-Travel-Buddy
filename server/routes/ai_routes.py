from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from database import get_collection
from bson import ObjectId
from datetime import datetime
import os
import json

bp = Blueprint('ai', __name__)

# Import Google Gemini API
try:
    import google.generativeai as genai
    genai.configure(api_key=os.getenv('GOOGLE_GEMINI_API_KEY'))
    GEMINI_AVAILABLE = True
except Exception:
    GEMINI_AVAILABLE = False

@bp.route('/generate-itinerary', methods=['POST'])
@jwt_required()
def generate_itinerary():
    """AI-powered itinerary generation using Google Gemini"""
    try:
        if not GEMINI_AVAILABLE:
            return jsonify({'error': 'AI service not configured'}), 503
        
        current_user_id = get_jwt_identity()
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['destination', 'days', 'interests', 'budget']
        for field in required_fields:
            if not data.get(field):
                return jsonify({'error': f'{field} is required'}), 400
        
        destination = data['destination']
        days = int(data['days'])
        interests = data.get('interests', [])
        budget = data.get('budget', 'medium')
        travelers = data.get('travelers', 1)
        travel_style = data.get('travel_style', 'balanced')
        
        # Build AI prompt
        prompt = f"""Create a detailed {days}-day travel itinerary for {destination}.

Travel Details:
- Number of travelers: {travelers}
- Budget level: {budget}
- Interests: {', '.join(interests)}
- Travel style: {travel_style}

Please provide:
1. Day-by-day itinerary with morning, afternoon, and evening activities
2. Recommended places to visit with brief descriptions
3. Estimated costs for each activity
4. Local food recommendations
5. Transportation tips
6. Best time to visit each attraction
7. Insider tips and cultural notes

Format the response as a structured JSON with this format:
{{
  "days": [
    {{
      "day": 1,
      "title": "Day title",
      "activities": [
        {{
          "time": "Morning",
          "title": "Activity name",
          "description": "Activity description",
          "location": "Location name",
          "coordinates": {{"lat": 0, "lng": 0}},
          "duration": "2 hours",
          "estimated_cost": "$20",
          "tips": "Helpful tips"
        }}
      ]
    }}
  ],
  "budget_breakdown": {{
    "accommodation": "$XXX",
    "food": "$XXX",
    "activities": "$XXX",
    "transportation": "$XXX",
    "total": "$XXX"
  }},
  "travel_tips": ["tip1", "tip2"],
  "best_time_to_visit": "Season",
  "packing_suggestions": ["item1", "item2"]
}}"""

        # Call Google Gemini API
        model = genai.GenerativeModel('gemini-pro')
        response = model.generate_content([
            "You are an expert travel planner with deep knowledge of destinations worldwide. Provide detailed, practical, and culturally-aware travel itineraries.",
            prompt
        ])
        
        # Parse response
        response_text = response.text
        
        # Extract JSON from response
        try:
            # Find JSON in response (handles case where response has extra text)
            start_idx = response_text.find('{')
            end_idx = response_text.rfind('}') + 1
            if start_idx != -1 and end_idx > start_idx:
                json_str = response_text[start_idx:end_idx]
                itinerary_data = json.loads(json_str)
            else:
                itinerary_data = json.loads(response_text)
        except json.JSONDecodeError:
            # If JSON parsing fails, return the text response
            itinerary_data = {"content": response_text}
        
        # Save generated itinerary to database
        itineraries_collection = get_collection('itineraries')
        itinerary_doc = {
            'user_id': ObjectId(current_user_id),
            'destination': destination,
            'days': days,
            'travelers': travelers,
            'budget': budget,
            'interests': interests,
            'travel_style': travel_style,
            'itinerary_data': itinerary_data,
            'created_at': datetime.utcnow(),
            'updated_at': datetime.utcnow()
        }
        
        result = itineraries_collection.insert_one(itinerary_doc)
        
        return jsonify({
            'message': 'Itinerary generated successfully',
            'itinerary_id': str(result.inserted_id),
            'itinerary': itinerary_data
        }), 201
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500       
        
@bp.route('/chat', methods=['POST'])
@jwt_required()
def chat_assistant():
    """Conversational AI travel assistant using Google Gemini"""
    try:
        if not GEMINI_AVAILABLE:
            return jsonify({'error': 'AI service not configured'}), 503
        
        current_user_id = get_jwt_identity()
        data = request.get_json()
        
        message = data.get('message')
        conversation_history = data.get('history', [])
        
        if not message:
            return jsonify({'error': 'Message is required'}), 400
        
        # Build conversation context
        system_prompt = "You are AASIYA, an AI travel assistant. You help users plan trips, answer travel questions, provide destination recommendations, and offer travel tips. Be friendly, helpful, and knowledgeable."
        
        # Build conversation string from history
        conversation = system_prompt + "\n\n"
        
        # Add conversation history
        for msg in conversation_history[-10:]:  # Keep last 10 messages for context
            role = msg['role'].capitalize()
            conversation += f"{role}: {msg['content']}\n"
        
        # Add current message
        conversation += f"User: {message}\nAssistant:"
        
        # Call Google Gemini API
        model = genai.GenerativeModel('gemini-pro')
        response = model.generate_content(conversation)
        
        assistant_reply = response.text
        
        # Save conversation to database
        conversations_collection = get_collection('conversations')
        conversations_collection.insert_one({
            'user_id': ObjectId(current_user_id),
            'message': message,
            'reply': assistant_reply,
            'timestamp': datetime.utcnow()
        })
        
        return jsonify({
            'reply': assistant_reply,
            'timestamp': datetime.utcnow().isoformat()
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/recommendations', methods=['POST'])
@jwt_required()
def get_recommendations():
    """Get AI-powered destination recommendations using Google Gemini"""
    try:
        if not GEMINI_AVAILABLE:
            return jsonify({'error': 'AI service not configured'}), 503
        
        current_user_id = get_jwt_identity()
        data = request.get_json()
        
        preferences = data.get('preferences', {})
        budget = data.get('budget', 'medium')
        duration = data.get('duration', 7)
        
        # Get user's past trips for context
        from database import get_trips_collection
        trips_collection = get_trips_collection()
        past_trips = list(trips_collection.find(
            {'user_id': ObjectId(current_user_id)},
            {'destination': 1, 'interests': 1}
        ).limit(5))
        
        past_destinations = [trip.get('destination', '') for trip in past_trips]
        
        prompt = f"""Based on the following preferences, recommend 5 travel destinations:

User Preferences:
- Budget: {budget}
- Trip duration: {duration} days
- Interests: {', '.join(preferences.get('interests', []))}
- Travel style: {preferences.get('travel_style', 'balanced')}
- Previously visited: {', '.join(past_destinations) if past_destinations else 'None'}

Provide recommendations in JSON format:
{{
  "recommendations": [
    {{
      "destination": "City, Country",
      "reason": "Why this destination matches",
      "highlights": ["highlight1", "highlight2"],
      "best_for": ["interest1", "interest2"],
      "estimated_budget": "$XXX",
      "best_season": "Season"
    }}
  ]
}}"""

        system_prompt = "You are a travel recommendation expert. Provide personalized destination suggestions based on user preferences. Return only valid JSON."
        
        # Call Google Gemini API
        model = genai.GenerativeModel('gemini-pro')
        response = model.generate_content([system_prompt, prompt])
        
        import json
        # Extract JSON from response text
        response_text = response.text
        json_start = response_text.find('{')
        json_end = response_text.rfind('}') + 1
        
        if json_start != -1 and json_end > json_start:
            json_str = response_text[json_start:json_end]
            recommendations = json.loads(json_str)
        else:
            recommendations = {"recommendations": []}
        
        return jsonify(recommendations), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/optimize-route', methods=['POST'])
@jwt_required()
def optimize_route():
    """Optimize multi-city travel route"""
    try:
        data = request.get_json()
        cities = data.get('cities', [])
        
        if len(cities) < 2:
            return jsonify({'error': 'At least 2 cities required'}), 400
        
        # Simple optimization: nearest neighbor algorithm
        # In production, use Google Maps Directions API or similar
        
        optimized_order = cities  # Placeholder - implement actual optimization
        
        return jsonify({
            'original_order': cities,
            'optimized_order': optimized_order,
            'savings': 'X hours',
            'total_distance': 'XXX km'
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@bp.route('/translate', methods=['POST'])
def translate_text():
    """Translate text for travelers using Google Gemini"""
    try:
        if not GEMINI_AVAILABLE:
            return jsonify({'error': 'Translation service not configured'}), 503
        
        data = request.get_json()
        text = data.get('text')
        target_language = data.get('target_language', 'en')
        
        if not text:
            return jsonify({'error': 'Text is required'}), 400
        
        system_prompt = f"Translate the following text to {target_language}. Only provide the translation, no explanations."
        
        # Call Google Gemini API
        model = genai.GenerativeModel('gemini-pro')
        response = model.generate_content([system_prompt, text])
        
        translation = response.text
        
        return jsonify({
            'original': text,
            'translation': translation,
            'target_language': target_language
        }), 200
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500
