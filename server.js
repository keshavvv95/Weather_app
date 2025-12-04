
const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const OWM_KEY = process.env.OWM_API_KEY;

if (!OWM_KEY) {
  console.error('ERROR: No OpenWeatherMap API key set in .env');
  process.exit(1);
}

app.use(cors());
app.use(express.static('public')); 

app.get('/weather', async (req, res) => {
  const city = req.query.city;
  if (!city) return res.status(400).json({ error: 'City parameter is required' });

  try {
    const url = `https://api.openweathermap.org/data/2.5/weather`;
    const resp = await axios.get(url, {
      params: {
        q: city,
        units: 'metric',     
        appid: OWM_KEY
      }
    });

    const data = resp.data;
    const result = {
      city: data.name,
      country: data.sys?.country,
      temp: data.main?.temp,
      feels_like: data.main?.feels_like,
      humidity: data.main?.humidity,
      wind_speed: data.wind?.speed,
      description: data.weather?.[0]?.description,
      icon: data.weather?.[0]?.icon
    };

    res.json(result);
  } catch (err) {
    if (err.response && err.response.status === 404) {
      return res.status(404).json({ error: 'City not found' });
    }
    console.error('Weather API error:', err.message);
    res.status(500).json({ error: 'Failed to fetch weather' });
  }
});

app.listen(PORT, () => {
  console.log(`Server started on http://localhost:${PORT}`);
});
