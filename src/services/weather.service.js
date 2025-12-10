const { fakeWeatherData, fakeForecastData } = require('../data/weather.data');

class WeatherService {
  constructor() {
    this.API_KEY = process.env.WEATHER_API_KEY || 'your_api_key_here';
    this.BASE_URL = 'https://api.openweathermap.org/data/2.5';
    this.useFakeData = !process.env.WEATHER_API_KEY;
  }

  async getWeatherByCity(cityName) {
    if (this.useFakeData || !this.API_KEY || this.API_KEY === 'your_api_key_here') {
      return this.getFakeWeather(cityName);
    }

    try {
      const response = await fetch(
        `${this.BASE_URL}/weather?q=${encodeURIComponent(cityName)}&appid=${this.API_KEY}&units=metric&lang=ru`
      );
      
      if (!response.ok) {
        throw new Error(`Ошибка API: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Ошибка при запросе к API погоды:', error);
      return this.getFakeWeather(cityName);
    }
  }

  async getWeatherByCoords(lat, lon) {
    if (this.useFakeData || !this.API_KEY || this.API_KEY === 'your_api_key_here') {
      return this.getFakeWeather('Москва');
    }

    try {
      const response = await fetch(
        `${this.BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${this.API_KEY}&units=metric&lang=ru`
      );
      
      if (!response.ok) {
        throw new Error(`Ошибка API: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Ошибка при запросе к API погоды:', error);
      return this.getFakeWeather('Москва');
    }
  }

  async getForecast(cityName) {
    if (this.useFakeData || !this.API_KEY || this.API_KEY === 'your_api_key_here') {
      return this.getFakeForecast(cityName);
    }

    try {
      const response = await fetch(
        `${this.BASE_URL}/forecast?q=${encodeURIComponent(cityName)}&appid=${this.API_KEY}&units=metric&lang=ru&cnt=5`
      );
      
      if (!response.ok) {
        throw new Error(`Ошибка API: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('Ошибка при запросе к API прогноза:', error);
      return this.getFakeForecast(cityName);
    }
  }

  getFakeWeather(cityName) {
    const normalizedCityName = Object.keys(fakeWeatherData).find(
      key => key.toLowerCase() === cityName.toLowerCase()
    ) || 'Москва';
    
    return fakeWeatherData[normalizedCityName];
  }

  getFakeForecast(cityName) {
    const normalizedCityName = Object.keys(fakeForecastData).find(
      key => key.toLowerCase() === cityName.toLowerCase()
    ) || 'Москва';
    
    return fakeForecastData[normalizedCityName];
  }

  searchCities(query) {
    const { cities } = require('../data/weather.data');
    const normalizedQuery = query.toLowerCase().trim();
    
    return cities.filter(city => 
      city.name.toLowerCase().includes(normalizedQuery) ||
      city.country.toLowerCase().includes(normalizedQuery)
    );
  }

  getAllCities() {
    const { cities } = require('../data/weather.data');
    return cities;
  }
}

module.exports = new WeatherService();