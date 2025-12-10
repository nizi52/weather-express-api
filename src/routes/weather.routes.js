const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weather.controller');

router.get('/cities', weatherController.getAllCities);

router.get('/city/:cityId', weatherController.getWeatherByCityId);

router.get('/search', weatherController.searchCity);

router.get('/forecast/:cityId', weatherController.getForecast);

router.post('/batch', weatherController.getBatchWeather);

router.get('/', (req, res) => {
  res.json({
    name: 'Weather Widget API',
    version: '1.0.0',
    description: 'API для получения фиктивных данных о погоде',
    endpoints: {
      cities: 'GET /api/weather/cities',
      city: 'GET /api/weather/city/:cityId',
      search: 'GET /api/weather/search?q=город',
      forecast: 'GET /api/weather/forecast/:cityId',
      batch: 'POST /api/weather/batch'
    }
  });
});

module.exports = router;