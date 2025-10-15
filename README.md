# Dynamic Profile API

A RESTful API endpoint that returns profile information along with dynamic cat facts from an external API.

##  Features

- **GET /me** endpoint that returns profile data with dynamic cat facts
- Real-time UTC timestamp generation
- External API integration with Cat Facts API
- Proper error handling and fallback mechanisms
- CORS enabled for cross-origin requests
- Timeout handling for external API calls

##  Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd dynamic-profile-api
```

2. Install dependencies:
```bash
npm install
```

3. Update your personal information in `server.js`:
   - Replace `your.email@example.com` with your actual email
   - Replace `Your Full Name` with your actual name
   - Update the stack field with your preferred backend technology

### Running Locally

1. Start the development server:
```bash
npm run dev
```

2. Or start the production server:
```bash
npm start
```

3. The server will run on `http://localhost:3000`

##  API Endpoints

### GET /me

Returns your profile information along with a random cat fact.

**Response Format:**
```json
{
  "status": "success",
  "user": {
    "email": "your.email@example.com",
    "name": "Your Full Name",
    "stack": "Node.js/Express"
  },
  "timestamp": "2025-10-15T12:34:56.789Z",
  "fact": "Cats have a third eyelid called a nictitating membrane."
}
```

**Response Headers:**
- `Content-Type: application/json`

### GET /

Health check endpoint that returns basic API information.

## 🛠 Technology Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **HTTP Client:** Axios
- **CORS:** cors middleware

##  Dependencies

### Production Dependencies
- `express`: Web framework for Node.js
- `axios`: HTTP client for making API requests
- `cors`: Enable Cross-Origin Resource Sharing

### Development Dependencies
- `nodemon`: Auto-restart server during development

##  Configuration

### Environment Variables

You can optionally set the following environment variables:

- `PORT`: Server port (default: 3000)

Example `.env` file:
```
PORT=3000
```

##  External API Integration

This application integrates with the [Cat Facts API](https://catfact.ninja/fact) to fetch random cat facts.

**Features:**
- 5-second timeout for external API calls
- Fallback cat fact if the external API fails
- Error logging for debugging

##  Error Handling

The application includes comprehensive error handling:

- **External API Failures:** Returns fallback cat fact
- **Network Timeouts:** 5-second timeout with graceful fallback
- **Server Errors:** Proper error responses with timestamps
- **404 Routes:** Custom not found responses

##  Testing

Test the endpoint manually:

```bash
# Using curl
curl http://localhost:3000/me

# Using wget
wget -qO- http://localhost:3000/me

# Or visit in browser
http://localhost:3000/me
```

##  Deployment

This application can be deployed to various platforms:

### Railway
1. Connect your GitHub repository to Railway
2. Deploy automatically from main branch
3. Railway will auto-detect Node.js and install dependencies

### Heroku
1. Create a new Heroku app
2. Connect to your GitHub repository
3. Deploy from main branch

### AWS/Other Cloud Providers
1. Set up your preferred cloud service
2. Configure Node.js environment
3. Deploy using your provider's deployment method

##  Development Notes

- The timestamp is generated fresh on each request
- Cat facts are fetched dynamically (not cached)
- All responses use proper HTTP status codes
- Content-Type headers are explicitly set

##  Acceptance Criteria Met

 Working GET /me endpoint accessible with 200 OK status  
 Response structure follows defined JSON schema exactly  
 All required fields present (status, user, timestamp, fact)  
 User object contains email, name, and stack with valid strings  
 Timestamp returns current UTC time in ISO 8601 format  
 Timestamp updates dynamically with every request  
 Fact field contains cat fact from Cat Facts API  
 New cat fact fetched on every request (not cached)  
 Response Content-Type header is application/json  
 Well-structured code following best practices  

##  Author

**Your Name**  
- Email: timothyabasiakara@gmail.com
- Stack: Node.js/Express

##  License

MIT License