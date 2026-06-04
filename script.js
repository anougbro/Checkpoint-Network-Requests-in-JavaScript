// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const weatherDisplay = document.getElementById('weatherDisplay');
const weatherInfo = document.getElementById('weatherInfo');
const loading = document.getElementById('loading');
const errorMsg = document.getElementById('errorMsg');

// Event Listeners
searchBtn.addEventListener('click', handleSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        handleSearch();
    }
});

// Handle Search
async function handleSearch() {
    const city = searchInput.value.trim();
    
    if (!city) {
        showError('Please enter a city name');
        return;
    }

    errorMsg.textContent = '';
    showLoading();

    try {
        const weatherData = await fetchWeatherData(city);
        displayWeather(weatherData);
        searchInput.value = '';
    } catch (error) {
        showError(error.message);
    }
}

// Fetch Weather Data
async function fetchWeatherData(city) {
    try {
        // First, get the city coordinates using Geocoding API
        const geoResponse = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
        );

        if (!geoResponse.ok) {
            throw new Error('Failed to fetch city data');
        }

        const geoData = await geoResponse.json();

        if (!geoData.results || geoData.results.length === 0) {
            throw new Error('City not found. Please try another city name.');
        }

        const { latitude, longitude, name, country, admin1 } = geoData.results[0];

        // Fetch weather data using coordinates
        const weatherResponse = await fetch(
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl,visibility&temperature_unit=celsius&wind_speed_unit=kmh&timezone=auto`
        );

        if (!weatherResponse.ok) {
            throw new Error('Failed to fetch weather data');
        }

        const weatherData = await weatherResponse.json();

        // Combine data
        return {
            city: name,
            country: country,
            region: admin1,
            current: weatherData.current,
            timezone: weatherData.timezone
        };
    } catch (error) {
        throw error;
    }
}

// Get Weather Description from WMO Code
function getWeatherDescription(code) {
    const weatherCodes = {
        0: 'Clear sky',
        1: 'Mainly clear',
        2: 'Partly cloudy',
        3: 'Overcast',
        45: 'Foggy',
        48: 'Depositing rime fog',
        51: 'Light drizzle',
        53: 'Moderate drizzle',
        55: 'Dense drizzle',
        61: 'Slight rain',
        63: 'Moderate rain',
        65: 'Heavy rain',
        71: 'Slight snow',
        73: 'Moderate snow',
        75: 'Heavy snow',
        77: 'Snow grains',
        80: 'Slight rain showers',
        81: 'Moderate rain showers',
        82: 'Violent rain showers',
        85: 'Slight snow showers',
        86: 'Heavy snow showers',
        95: 'Thunderstorm',
        96: 'Thunderstorm with slight hail',
        99: 'Thunderstorm with heavy hail'
    };
    return weatherCodes[code] || 'Unknown';
}

// Get Weather Icon based on WMO Code
function getWeatherIcon(code) {
    if (code === 0) return '☀️';
    if (code === 1 || code === 2) return '⛅';
    if (code === 3) return '☁️';
    if (code === 45 || code === 48) return '🌫️';
    if (code >= 51 && code <= 55) return '🌧️';
    if (code >= 61 && code <= 65) return '🌧️';
    if (code >= 71 && code <= 77) return '❄️';
    if (code >= 80 && code <= 82) return '🌦️';
    if (code >= 85 && code <= 86) return '❄️';
    if (code >= 95 && code <= 99) return '⛈️';
    return '🌤️';
}

// Get Weather Icon Image URL
function getWeatherIconUrl(code) {
    // Using OpenWeatherMap icon style (we'll use emoji fallback in the display)
    const iconMap = {
        0: '☀️',
        1: '⛅',
        2: '⛅',
        3: '☁️',
        45: '🌫️',
        48: '🌫️',
        51: '🌧️',
        53: '🌧️',
        55: '🌧️',
        61: '🌧️',
        63: '🌧️',
        65: '🌧️',
        71: '❄️',
        73: '❄️',
        75: '❄️',
        77: '❄️',
        80: '🌦️',
        81: '🌦️',
        82: '🌦️',
        85: '❄️',
        86: '❄️',
        95: '⛈️',
        96: '⛈️',
        99: '⛈️'
    };
    return iconMap[code] || '🌤️';
}

// Display Weather
function displayWeather(data) {
    const { city, country, current, timezone } = data;

    // Update city info
    document.getElementById('cityName').textContent = `${city}, ${country}`;
    
    // Update date and time
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    document.getElementById('dateTime').textContent = now.toLocaleDateString('en-US', options);

    // Update main weather info
    document.getElementById('temperature').textContent = Math.round(current.temperature_2m);
    
    const weatherIcon = getWeatherIcon(current.weather_code);
    document.getElementById('weatherIcon').textContent = weatherIcon;
    document.getElementById('weatherIcon').style.fontSize = '80px';
    
    const description = getWeatherDescription(current.weather_code);
    document.getElementById('weatherDescription').textContent = description;

    // Update weather details
    document.getElementById('humidity').textContent = `${current.relative_humidity_2m}%`;
    document.getElementById('windSpeed').textContent = `${Math.round(current.wind_speed_10m)} km/h`;
    document.getElementById('feelsLike').textContent = `${Math.round(current.apparent_temperature)}°C`;
    document.getElementById('pressure').textContent = `${Math.round(current.pressure_msl)} mb`;
    document.getElementById('visibility').textContent = `${(current.visibility / 1000).toFixed(1)} km`;
    
    // For max temp, we'll show the current temperature as a placeholder
    // since the free API doesn't provide forecast in the current endpoint
    document.getElementById('maxTemp').textContent = `${Math.round(current.temperature_2m)}°C`;

    // Show weather info and hide loading
    loading.style.display = 'none';
    weatherInfo.style.display = 'block';
}

// Show Loading State
function showLoading() {
    loading.textContent = 'Fetching weather data...';
    loading.style.display = 'block';
    weatherInfo.style.display = 'none';
}

// Show Error
function showError(message) {
    errorMsg.textContent = '❌ ' + message;
    loading.style.display = 'block';
    loading.textContent = 'Enter a city name to get started...';
    weatherInfo.style.display = 'none';
}

// Initialize
window.addEventListener('load', () => {
    loading.textContent = 'Enter a city name to get started...';
    loading.style.display = 'block';
    weatherInfo.style.display = 'none';
    searchInput.focus();
});
