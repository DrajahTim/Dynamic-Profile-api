const express = require('express');
const axios = require('axios');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Cat Facts API URL
const CAT_FACTS_API = 'https://catfact.ninja/fact';

// GET /me endpoint
app.get('/me', async (req, res) => {
  try {
    // Set response content type
    res.setHeader('Content-Type', 'application/json');
    
    // Get current UTC timestamp in ISO 8601 format
    const timestamp = new Date().toISOString();
    
    // Fetch cat fact from external API with timeout
    let catFact;
    try {
      const response = await axios.get(CAT_FACTS_API, {
        timeout: 5000, // 5 second timeout
        headers: {
          'Accept': 'application/json'
        }
      });
      catFact = response.data.fact;
    } catch (apiError) {
      // Fallback cat fact if external API fails
      console.error('Cat Facts API error:', apiError.message);
      catFact = 'Cats are amazing creatures with incredible abilities and unique personalities.';
    }
    
    // Prepare response according to required structure
    const profileResponse = {
      status: 'success',
      user: {
        email: 'timothyabasiakara@gmail.com',
        name: 'Timothy Abasiakara', 
        stack: 'Node.js/Express', 
      },
      timestamp: timestamp,
      fact: catFact
    };
    
    // Return successful response
    res.status(200).json(profileResponse);
    
  } catch (error) {
    console.error('Server error:', error.message);
    
    // Return error response with proper structure
    res.status(500).json({
      status: 'error',
      message: 'Internal server error',
      timestamp: new Date().toISOString()
    });
  }
});

// Health check endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Dynamic Profile API',
    status: 'running',
    endpoints: {
      profile: '/me'
    }
  });
});

// Handle 404 for unknown routes
app.use('*', (req, res) => {
  res.status(404).json({
    status: 'error',
    message: 'Route not found',
    timestamp: new Date().toISOString()
  });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Unhandled error:', error);
  res.status(500).json({
    status: 'error',
    message: 'Internal server error',
    timestamp: new Date().toISOString()
  });
});

// Start server
app.listen(PORT, () => {
  console.log(` Server is running on port ${PORT}`);
  console.log(` Profile endpoint: http://localhost:${PORT}/me`);
  console.log(` Cat Facts API: ${CAT_FACTS_API}`);
});

module.exports = app;