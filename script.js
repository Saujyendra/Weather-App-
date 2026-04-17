// DOM elements
const cityInput = document.getElementById('city-input');
const fetchButton = document.getElementById('fetch-button');
const weatherInfo = document.querySelector('.weather-info');
const errorMessage = document.querySelector('.error');
const loadingMessage = document.querySelector('.loading');

// Event listeners
fetchButton.addEventListener('click', fetchWeather);
cityInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    fetchWeather();
  }
});

// Fetch weather data
async function fetchWeather() {
  const city = cityInput.value.trim();
  if (!city) {
    showError('Please enter a city name');
    return;
  }

  // Show loading state
  showLoading();
  hideWeather();
  hideError();

  try {
    const response = await fetch(`http://localhost:3000/weather?city=${encodeURIComponent(city)}`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to fetch weather data');
    }

    displayWeather(data);
  } catch (error) {
    showError(error.message);
  } finally {
    hideLoading();
  }
}

// Display weather information
function displayWeather(data) {
  document.querySelector('.city-name').textContent = `${data.city}, ${data.country}`;
  document.querySelector('.temperature').textContent = `${Math.round(data.temperature)}°C`;
  document.querySelector('.condition').textContent = data.condition;
  document.querySelector('.feels-like-value').textContent = `${Math.round(data.feelsLike)}°C`;
  document.querySelector('.humidity-value').textContent = `${data.humidity}%`;

  weatherInfo.classList.add('show');
}

// Show error message
function showError(message) {
  errorMessage.textContent = message;
  errorMessage.classList.add('show');
}

// Hide error message
function hideError() {
  errorMessage.classList.remove('show');
}

// Show loading message
function showLoading() {
  loadingMessage.classList.add('show');
}

// Hide loading message
function hideLoading() {
  loadingMessage.classList.remove('show');
}

// Hide weather info
function hideWeather() {
  weatherInfo.classList.remove('show');
}