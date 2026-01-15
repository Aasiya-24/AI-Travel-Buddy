# Aasiya Travel Backend - Flask API

Complete Flask backend for the Aasiya Travel platform with MongoDB integration.

## 🚀 Features

- **User Authentication**: JWT-based authentication with register, login, refresh tokens
- **Trip Management**: CRUD operations for trip planning and management
- **Destination Discovery**: Browse and search travel destinations
- **User Profiles**: Manage user preferences and travel history
- **MongoDB Integration**: Flexible NoSQL database for scalable data storage

## 📋 Prerequisites

- Python 3.8+
- MongoDB (local or MongoDB Atlas)
- pip (Python package manager)

## 🛠️ Setup Instructions

### 1. Install Dependencies

```bash
cd server
pip install -r requirements.txt
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

**Required Variables:**

- `MONGO_URI`: Your MongoDB connection string
- `SECRET_KEY`: Flask secret key for sessions
- `JWT_SECRET_KEY`: Secret key for JWT tokens

**Optional Variables:**

- `OPENAI_API_KEY`: For AI-powered itinerary generation
- `GOOGLE_PLACES_API_KEY`: For location data
- Email settings for notifications

### 3. Setup MongoDB

**Option A: Local MongoDB**

```bash
# Install MongoDB Community Edition
# https://www.mongodb.com/try/download/community

# Start MongoDB service
mongod
```

**Option B: MongoDB Atlas (Cloud)**

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Get connection string
4. Add to `.env` as `MONGO_URI`

### 4. Seed Database (Optional)

Populate the database with sample destinations:

```bash
python utils/seed_data.py
```

### 5. Run the Server

**Development Mode:**

```bash
python app.py
```

**Production Mode:**

```bash
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

The API will be available at `http://localhost:5000`

## 📚 API Documentation

### Base URL

```
http://localhost:5000/api
```

### Authentication Endpoints

#### Register User

```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

#### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}
```

#### Get Current User

```http
GET /api/auth/me
Authorization: Bearer <access_token>
```

### Trip Endpoints

#### Get All Trips

```http
GET /api/trips
Authorization: Bearer <access_token>
```

#### Create Trip

```http
POST /api/trips
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "destination": "Paris, France",
  "start_date": "2024-06-01T00:00:00Z",
  "end_date": "2024-06-07T00:00:00Z",
  "travelers": 2,
  "budget": "medium",
  "interests": ["culture", "food", "museums"]
}
```

#### Update Trip

```http
PUT /api/trips/<trip_id>
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "status": "completed",
  "notes": "Amazing trip!"
}
```

#### Delete Trip

```http
DELETE /api/trips/<trip_id>
Authorization: Bearer <access_token>
```

### Destination Endpoints

#### Get All Destinations

```http
GET /api/destinations
Query Params: ?category=beach&price_range=medium&limit=20
```

#### Search Destinations

```http
POST /api/destinations/search
Content-Type: application/json

{
  "query": "tropical",
  "categories": ["beach", "nature"],
  "min_rating": 4.5
}
```

#### Get Featured Destinations

```http
GET /api/destinations/featured?limit=10
```

### User Profile Endpoints

#### Get Profile

```http
GET /api/users/profile
Authorization: Bearer <access_token>
```

#### Update Profile

```http
PUT /api/users/profile
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "name": "Jane Doe",
  "bio": "Travel enthusiast"
}
```

#### Update Preferences

```http
PUT /api/users/preferences
Authorization: Bearer <access_token>
Content-Type: application/json

{
  "interests": ["adventure", "culture"],
  "budget_range": "medium",
  "travel_style": "explorer"
}
```

## 🗂️ Project Structure

```
server/
├── app.py                  # Main Flask application
├── config.py              # Configuration settings
├── database.py            # MongoDB connection
├── requirements.txt       # Python dependencies
├── .env.example          # Environment variables template
├── models/               # Data models
│   ├── user.py
│   ├── trip.py
│   └── destination.py
├── routes/               # API routes
│   ├── auth_routes.py
│   ├── trip_routes.py
│   ├── destination_routes.py
│   └── user_routes.py
└── utils/                # Utilities
    ├── jwt_utils.py
    └── seed_data.py
```

## 🔐 Security Features

- Password hashing with bcrypt
- JWT token-based authentication
- CORS configuration for frontend integration
- Environment variable protection
- Input validation and sanitization

## 🚢 Deployment

### Heroku

```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create app
heroku create aasiya-travel-api

# Add MongoDB addon or use Atlas
heroku addons:create mongolab

# Set environment variables
heroku config:set SECRET_KEY=your-secret-key
heroku config:set JWT_SECRET_KEY=your-jwt-secret

# Deploy
git push heroku main
```

### Docker

```bash
# Build image
docker build -t aasiya-travel-api .

# Run container
docker run -p 5000:5000 --env-file .env aasiya-travel-api
```

## 🧪 Testing

```bash
# Install testing dependencies
pip install pytest pytest-flask

# Run tests
pytest
```

## 📝 MongoDB Connection String Format

**Local MongoDB:**

```
mongodb://localhost:27017/aasiya_travel
```

**MongoDB Atlas:**

```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/aasiya_travel?retryWrites=true&w=majority
```

Replace `<username>` and `<password>` with your actual credentials.

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## 📄 License

MIT License

## 🆘 Support

For issues or questions:

- Check documentation
- Review error logs
- Contact development team

---

**Ready to provide MongoDB URL?** Add it to your `.env` file as:

```
MONGO_URI=your-mongodb-connection-string-here
```
