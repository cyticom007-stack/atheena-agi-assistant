# Atheena AGI Assistant

Atheena is a powerful Artificial General Intelligence (AGI) voice assistant with a dynamic web application and comprehensive backend control panel. Inspired by Iron Man's JARVIS, Atheena offers advanced voice interaction capabilities, real-time analytics, and complete administrative control.

## Features

### Core Features
- **Advanced Voice Recognition**: Real-time speech-to-text processing with multiple AI engine support
- **Natural Language Processing**: Context-aware conversation handling with Watson Assistant and OpenAI integration
- **Multi-modal Interaction**: Voice, text, and gesture-based communication
- **Real-time Updates**: WebSocket-powered live data synchronization
- **Multi-language Support**: Configurable language processing

### Control Panel Features
- **Dashboard Analytics**: Real-time statistics, user metrics, and performance monitoring
- **User Management**: Complete user administration with role-based access control
- **Conversation History**: Detailed voice interaction logs with search and filtering
- **System Monitoring**: Resource usage, API health checks, and error tracking
- **Settings Management**: Comprehensive configuration for voice, integrations, and security

### Technical Features
- **Scalable Architecture**: Microservices-ready design with modular components
- **Secure Authentication**: JWT-based authentication with password hashing
- **Database Integration**: MongoDB for data persistence with Redis caching
- **RESTful API**: Comprehensive API endpoints with rate limiting
- **Responsive Design**: Mobile-first interface with progressive enhancement

## Installation

### Prerequisites
- Node.js 16 or higher
- MongoDB 4.4 or higher
- Redis 6.0 or higher
- npm or yarn package manager

### Quick Start

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/atheena-agi-assistant.git
cd atheena-agi-assistant
```

2. **Install dependencies**
```bash
# Backend dependencies
cd backend
npm install

# Frontend dependencies (if needed)
cd ../frontend
npm install
```

3. **Configure environment variables**
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your configuration
nano .env
```

4. **Start the services**
```bash
# Start MongoDB
mongod

# Start Redis
redis-server

# Start the backend server
cd backend
npm run dev

# The frontend is served by the backend at /control-panel
# Access at: http://localhost:5000/control-panel
```

## Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 5000 |
| `NODE_ENV` | Environment mode | development |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/atheena |
| `REDIS_URL` | Redis connection string | redis://localhost:6379 |
| `JWT_SECRET` | JWT signing key | your-super-secret-jwt-key-change-in-production |
| `WATSON_API_KEY` | IBM Watson API key | your-watson-api-key |
| `OPENAI_API_KEY` | OpenAI API key | your-openai-api-key |

### AI Service Configuration

#### IBM Watson Assistant
1. Create an IBM Cloud account
2. Provision Watson Assistant service
3. Create an assistant and get the Assistant ID
4. Configure the API key and URL in .env

#### OpenAI
1. Create an OpenAI account
2. Generate an API key
3. Add the key to .env

## API Documentation

### Authentication Endpoints

#### Register
```
POST /api/auth/register
Content-Type: application/json

{
    "username": "string",
    "email": "string",
    "password": "string"
}
```

#### Login
```
POST /api/auth/login
Content-Type: application/json

{
    "email": "string",
    "password": "string"
}
```

#### Get Current User
```
GET /api/auth/me
Authorization: Bearer <token>
```

### Voice Assistant Endpoints

#### Process Voice Command
```
POST /api/voice/process
Content-Type: application/json
Authorization: Bearer <token>

{
    "voiceData": {
        "text": "string",
        "audio": "base64"
    },
    "userId": "string",
    "sessionId": "string"
}
```

#### Get Conversation History
```
GET /api/voice/history/:sessionId
Authorization: Bearer <token>
```

### Dashboard Endpoints

#### Get Overview
```
GET /api/dashboard/overview
Authorization: Bearer <token>
```

#### Get Analytics
```
GET /api/dashboard/analytics
Authorization: Bearer <token>
```

#### Get Users
```
GET /api/dashboard/users?page=1&limit=10&search=
Authorization: Bearer <token>
```

### Settings Endpoints

#### Get User Settings
```
GET /api/settings/user
Authorization: Bearer <token>
```

#### Update User Settings
```
PUT /api/settings/user
Content-Type: application/json
Authorization: Bearer <token>

{
    "preferences": {
        "voiceType": "female",
        "responseSpeed": 5,
        "webSearch": true
    }
}
```

## Usage Examples

### Basic Voice Interaction

1. Open the control panel at `http://localhost:5000/control-panel`
2. Register or login to your account
3. Click the "Start Listening" button
4. Speak your command (e.g., "What's the weather today?")
5. Atheena will process your request and respond

### Programmatic Integration

```javascript
const axios = require('axios');

// Initialize assistant
async function initializeAssistant() {
    const response = await axios.post('http://localhost:5000/api/voice/process', {
        voiceData: { text: 'Hello' },
        userId: 'user123',
        sessionId: 'session1'
    }, {
        headers: {
            'Authorization': 'Bearer your-token-here'
        }
    });

    return response.data;
}

// Get conversation history
async function getConversationHistory(sessionId) {
    const response = await axios.get(`http://localhost:5000/api/voice/history/${sessionId}`, {
        headers: {
            'Authorization': 'Bearer your-token-here'
        }
    });

    return response.data;
}
```

## Development

### Project Structure

```
atheena-agi-assistant/
├── backend/                 # Node.js backend API
│   ├── src/
│   │   ├── controllers/     # API route handlers
│   │   ├── models/         # Database models
│   │   ├── routes/         # API route definitions
│   │   ├── middleware/     # Custom middleware
│   │   └── index.js        # Main server file
│   ├── package.json        # Backend dependencies
│   └── .env               # Environment variables
├── frontend/               # Web application
│   ├── public/            # Static assets
│   │   ├── index.html     # Main HTML file
│   │   ├── styles.css     # Stylesheets
│   │   └── script.js      # Frontend JavaScript
│   └── package.json       # Frontend dependencies
├── .env.example           # Environment variables template
├── README.md              # This file
└── docker-compose.yml     # Docker configuration
```

### Code Style

- Use ES6+ syntax
- Follow Airbnb JavaScript style guide
- Use async/await for asynchronous operations
- Implement proper error handling
- Write unit tests for critical functions

## Deployment

### Docker Deployment

```bash
# Build and run with Docker Compose
docker-compose up -d

# Access the application at http://localhost:5000
```

### Production Configuration

1. Set `NODE_ENV=production`
2. Configure SSL/TLS certificates
3. Set up reverse proxy (nginx/apache)
4. Configure database connection strings
5. Set up monitoring and logging

## Security Considerations

- Always use HTTPS in production
- Regularly update dependencies
- Implement proper input validation
- Use environment variables for secrets
- Enable rate limiting
- Regular security audits

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please open an issue in the GitHub repository or contact the development team.

---

**Atheena AGI Assistant** - Building the future of intelligent voice interaction