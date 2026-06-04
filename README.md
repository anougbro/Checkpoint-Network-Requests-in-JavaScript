# Weather App 🌤️

A simple, responsive weather application that fetches real-time weather data for any city in the world.

## Features

✨ **Real-time Weather Data**: Get current weather conditions including:
- Temperature
- Weather condition (clear, cloudy, rainy, snowy, etc.)
- Humidity level
- Wind speed
- "Feels like" temperature
- Atmospheric pressure
- Visibility

📱 **Fully Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

🎨 **Beautiful UI**: Modern gradient design with smooth animations and interactive elements

🔍 **Easy Search**: Simply type a city name and press Enter or click the search button

## Project Structure

```
weather-app/
├── index.html      # HTML structure
├── styles.css      # CSS styling and responsive design
├── script.js       # JavaScript for API calls and functionality
└── README.md       # This file
```

## Files Included

### index.html
- HTML5 semantic structure
- Meta tags for proper viewport and character encoding
- Search input and button
- Weather display sections
- Weather details grid

### styles.css
- Modern gradient background
- Responsive grid layout
- Media queries for mobile, tablet, and desktop
- Smooth animations and transitions
- Beautiful card designs for weather details

### script.js
- Fetch weather data from Open-Meteo API (free, no API key required)
- Geocoding to convert city names to coordinates
- Weather code to description conversion
- Dynamic HTML updates
- Error handling and user feedback

## How to Use

1. **Extract the files**: Unzip the weather-app folder to your desired location

2. **Open the app**: 
   - Simply open `index.html` in your web browser
   - No server or installation required!

3. **Search for weather**:
   - Type a city name in the search box
   - Press Enter or click the Search button
   - View the weather information

## API Used

This app uses the **Open-Meteo API** - a free, open-source weather API that doesn't require authentication.

- **Geocoding API**: Converts city names to geographic coordinates
- **Weather API**: Retrieves current weather data for those coordinates

No API keys needed! The app works out of the box.

## Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Responsive Breakpoints

- **Mobile**: < 480px
- **Tablet**: 480px - 768px
- **Desktop**: > 768px

## Features Explained

### Search Function
- Type any city name from around the world
- Press Enter or click Search button
- Handles invalid city names with error messages

### Weather Display
Shows comprehensive weather information including:
- Current temperature
- Weather icon representation
- Humidity percentage
- Wind speed in km/h
- "Feels like" temperature (wind chill)
- Atmospheric pressure
- Visibility distance

### Responsive Design
The app automatically adjusts layout for:
- Desktop screens (full layout)
- Tablets (optimized spacing)
- Mobile phones (single column layout)

## Error Handling

The app includes error handling for:
- Invalid city names
- Network connection issues
- Empty search input
- API failures

## Future Enhancement Ideas

Here are some features you could add:
- 5-day or 7-day forecast
- Multiple city search history
- Temperature unit toggle (Celsius/Fahrenheit)
- Weather alerts
- UV index
- Air quality index
- Sunrise/Sunset times
- Local storage to save favorite cities

## Customization

### Change Colors
Edit the background gradient in `styles.css`:
```css
body {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}
```

### Change Font
Modify the font-family in `styles.css`:
```css
body {
    font-family: 'Your Font Name', sans-serif;
}
```

### Modify Details Displayed
Edit the HTML in `index.html` to add/remove weather detail cards, then update the JavaScript in `script.js` to populate them.

## Troubleshooting

**Weather data not showing?**
- Check your internet connection
- Make sure you typed the city name correctly
- Try a different city
- Check browser console for errors (F12)

**Styling looks off?**
- Clear your browser cache (Ctrl+Shift+Delete)
- Try opening in a different browser
- Make sure all files are in the same folder

**App not loading?**
- Make sure you're opening `index.html` directly
- Check that all three files (HTML, CSS, JS) are present
- Use a modern web browser

## License

Free to use and modify for personal and educational purposes.

## Support

For issues or questions, check the error messages in the browser console (F12 > Console tab).

---

Enjoy using the Weather App! 🌈
