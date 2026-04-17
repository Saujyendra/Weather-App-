const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Debug: Verify API key is loaded
const apiKey = process.env.API_KEY;
if (!apiKey || apiKey === 'your_api_key_here') {
  console.error('⚠️  WARNING: API_KEY not configured in .env file!');
  console.log('Please add your WeatherAPI key to .env: API_KEY=your_actual_key');
} else {
  console.log('✓ API key loaded successfully');
}

// Enable CORS
app.use(cors());

// Weather endpoint
app.get('/weather', async (req, res) => {
  const city = req.query.city;
  if (!city) {
    return res.status(400).json({ error: 'City parameter is required' });
  }

  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey || apiKey === 'your_api_key_here') {
      console.error('❌ API key not found or invalid');
      return res.status(500).json({ error: 'API key not configured. Please add API_KEY to your .env file from https://www.weatherapi.com/' });
    }

    const response = await axios.get(`https://api.weatherapi.com/v1/current.json?key=${apiKey}&q=${encodeURIComponent(city)}&aqi=no`);
    const data = response.data;

    const weatherData = {
      city: data.location.name,
      country: data.location.country,
      temperature: data.current.temp_c,
      condition: data.current.condition.text,
      feelsLike: data.current.feelslike_c,
      humidity: data.current.humidity,
      icon: data.current.condition.icon
    };

    res.json(weatherData);
  } catch (error) {
    if (error.response) {
      if (error.response.status === 400) {
        res.status(404).json({ error: 'City not found' });
      } else if (error.response.status === 401) {
        res.status(500).json({ error: 'Invalid API key. Please check your WeatherAPI key in the .env file.' });
      } else {
        res.status(500).json({ error: 'Weather service temporarily unavailable' });
      }
    } else {
      console.error('Error fetching weather data:', error.message);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});