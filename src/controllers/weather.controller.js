const { cities, generateWeather, generateForecast } = require('../data/weather.data');

class WeatherController {
  getAllCities(req, res) {
    try {
      const cityList = cities.map(city => ({
        id: city.id,
        name: city.name,
        country: city.country
      }));
      
      res.json({
        success: true,
        count: cityList.length,
        cities: cityList
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Ошибка при получении списка городов'
      });
    }
  }

  getWeatherByCityId(req, res) {
    try {
      const cityId = parseInt(req.params.cityId);
      
      if (isNaN(cityId)) {
        return res.status(400).json({
          success: false,
          error: 'Некорректный ID города'
        });
      }
      
      const weatherData = generateWeather(cityId);
      
      if (!weatherData) {
        return res.status(404).json({
          success: false,
          error: 'Город не найден'
        });
      }
      
      res.json({
        success: true,
        ...weatherData
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Ошибка при получении данных о погоде'
      });
    }
  }

  searchCity(req, res) {
    try {
      const query = req.query.q;
      
      if (!query || query.trim().length < 2) {
        return res.status(400).json({
          success: false,
          error: 'Строка поиска должна содержать минимум 2 символа'
        });
      }
      
      const searchTerm = query.toLowerCase().trim();
      const results = cities.filter(city => 
        city.name.toLowerCase().includes(searchTerm) ||
        city.country.toLowerCase().includes(searchTerm)
      );
      
      res.json({
        success: true,
        query: searchTerm,
        count: results.length,
        results: results.map(city => ({
          id: city.id,
          name: city.name,
          country: city.country
        }))
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Ошибка при поиске города'
      });
    }
  }

  getForecast(req, res) {
    try {
      const cityId = parseInt(req.params.cityId);
      
      if (isNaN(cityId)) {
        return res.status(400).json({
          success: false,
          error: 'Некорректный ID города'
        });
      }
      
      const city = cities.find(c => c.id === cityId);
      
      if (!city) {
        return res.status(404).json({
          success: false,
          error: 'Город не найден'
        });
      }
      
      const forecast = generateForecast(cityId);
      const currentWeather = generateWeather(cityId);
      
      res.json({
        success: true,
        city: {
          id: city.id,
          name: city.name,
          country: city.country
        },
        current: currentWeather,
        forecast: forecast
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Ошибка при получении прогноза погоды'
      });
    }
  }

  getBatchWeather(req, res) {
    try {
      const cityIds = req.body.cityIds;
      
      if (!Array.isArray(cityIds) || cityIds.length === 0) {
        return res.status(400).json({
          success: false,
          error: 'Необходим массив ID городов'
        });
      }
      
      if (cityIds.length > 10) {
        return res.status(400).json({
          success: false,
          error: 'Максимум 10 городов за один запрос'
        });
      }
      
      const weatherData = cityIds.map(cityId => {
        const id = parseInt(cityId);
        if (isNaN(id)) return null;
        
        const weather = generateWeather(id);
        return weather ? {
          cityId: id,
          ...weather
        } : null;
      }).filter(Boolean);
      
      res.json({
        success: true,
        count: weatherData.length,
        weather: weatherData
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: 'Ошибка при получении данных для нескольких городов'
      });
    }
  }
}

module.exports = new WeatherController();