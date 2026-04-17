# Weather App

A modern, responsive full-stack weather application built with HTML, CSS, JavaScript (frontend) and Node.js with Express (backend).

## Features

- 🌤️ Modern UI with gradient background and glassmorphism design
- 📱 Responsive design (mobile-friendly)
- 🌡️ Real-time weather data (temperature, condition, feels like, humidity)
- 🔍 City search functionality
- ⚠️ Error handling for invalid cities
- ⏳ Loading states
- 🎨 Smooth animations and hover effects

## Tech Stack

### Frontend
- HTML5
- CSS3 (no frameworks)
- Vanilla JavaScript

### Backend
- Node.js
- Express.js
- Axios for API calls
- CORS enabled

### API
- WeatherAPI (https://www.weatherapi.com/)

## Project Structure

```
weather-app/
├── index.html          # Main HTML file
├── style.css           # CSS styles
├── script.js           # Frontend JavaScript
├── server.js           # Backend server
├── package.json        # Node.js dependencies
├── .env               # Environment variables (API key)
├── .gitignore         # Git ignore file
└── README.md          # This file
```

## Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd weather-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   - Get a free API key from [WeatherAPI](https://www.weatherapi.com/)
   - Create a `.env` file in the root directory
   - Add your API key:
     ```
     WEATHER_API_KEY=your_actual_api_key_here
     ```

## Usage

### Running the Backend

1. **Start the server:**
   ```bash
   npm start
   ```
   Or for development with auto-restart:
   ```bash
   npm run dev
   ```

2. The server will run on `http://localhost:3000`

### Running the Frontend

1. Open `index.html` in your browser
   - You can open it directly in the browser or use a local server

2. Enter a city name in the input field

3. Click "Get Weather" or press Enter

4. View the weather information

## API Endpoints

### GET /weather
Fetches weather data for a specified city.

**Query Parameters:**
- `city` (required): Name of the city

**Example:**
```
GET http://localhost:3000/weather?city=London
```

**Response:**
```json
{
  "city": "London",
  "country": "United Kingdom",
  "temperature": 15.0,
  "condition": "Partly cloudy",
  "feelsLike": 14.0,
  "humidity": 72,
  "icon": "//cdn.weatherapi.com/weather/64x64/day/116.png"
}
```

## Deployment

### Backend Deployment
1. Choose a hosting service (Heroku, Railway, Render, etc.)
2. Set environment variables in your hosting platform
3. Deploy the Node.js application

### Frontend Deployment
1. The frontend is a static HTML file, so you can host it on any static hosting service (GitHub Pages, Netlify, Vercel, etc.)
2. Update the API endpoint in `script.js` to point to your deployed backend URL

### Example Deployment Steps

**For Backend (using Railway):**
1. Connect your GitHub repository to Railway
2. Add environment variable: `WEATHER_API_KEY=your_key`
3. Deploy

**For Frontend (using Netlify):**
1. Upload `index.html`, `style.css`, and `script.js` to Netlify
2. Update the fetch URL in `script.js` to your backend URL
3. Deploy

## Security Notes

- The API key is stored securely in the backend `.env` file
- Never expose API keys in frontend code
- The `.env` file is included in `.gitignore` to prevent accidental commits

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.

## Acknowledgments

- Weather data provided by [WeatherAPI](https://www.weatherapi.com/)
- Icons from WeatherAPI