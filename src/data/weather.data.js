const cities = [
  { id: 1, name: 'Москва', country: 'Россия', lat: 55.7558, lon: 37.6173 },
  { id: 2, name: 'Санкт-Петербург', country: 'Россия', lat: 59.9343, lon: 30.3351 },
  { id: 3, name: 'Новосибирск', country: 'Россия', lat: 55.0084, lon: 82.9357 },
  { id: 4, name: 'Екатеринбург', country: 'Россия', lat: 56.8389, lon: 60.6057 },
  { id: 5, name: 'Казань', country: 'Россия', lat: 55.7961, lon: 49.1064 },
  { id: 6, name: 'Минск', country: 'Беларусь', lat: 53.9045, lon: 27.5615 },
  { id: 7, name: 'Киев', country: 'Украина', lat: 50.4501, lon: 30.5234 },
  { id: 8, name: 'Астана', country: 'Казахстан', lat: 51.1694, lon: 71.4491 },
  { id: 9, name: 'Лондон', country: 'Великобритания', lat: 51.5074, lon: -0.1278 },
  { id: 10, name: 'Нью-Йорк', country: 'США', lat: 40.7128, lon: -74.0060 }
];

const weatherConditions = [
  'Ясно', 'Облачно', 'Пасмурно', 'Небольшой дождь', 
  'Дождь', 'Ливень', 'Гроза', 'Снег', 'Туман'
];

const windDirections = ['С', 'СВ', 'В', 'ЮВ', 'Ю', 'ЮЗ', 'З', 'СЗ'];

function generateWeather(cityId) {
  const city = cities.find(c => c.id === cityId) || cities[0];
  const temperature = Math.floor(Math.random() * 40) - 10;
  const feelsLike = temperature + Math.floor(Math.random() * 5) - 2;
  const condition = weatherConditions[Math.floor(Math.random() * weatherConditions.length)];
  const humidity = Math.floor(Math.random() * 60) + 30;
  const pressure = Math.floor(Math.random() * 40) + 730;
  const windSpeed = Math.floor(Math.random() * 15);
  const windDirection = windDirections[Math.floor(Math.random() * windDirections.length)];
  
  return {
    city: {
      id: city.id,
      name: city.name,
      country: city.country,
      coordinates: {
        lat: city.lat,
        lon: city.lon
      }
    },
    temperature: {
      current: temperature,
      feelsLike: feelsLike,
      unit: '°C'
    },
    condition: condition,
    humidity: humidity,
    pressure: pressure,
    wind: {
      speed: windSpeed,
      direction: windDirection
    },
    updatedAt: new Date().toISOString()
  };
}

function generateForecast(cityId) {
  const forecast = [];
  const today = new Date();
  
  for (let i = 0; i < 5; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    
    forecast.push({
      date: date.toISOString().split('T')[0],
      day: {
        temperature: Math.floor(Math.random() * 30) - 5,
        condition: weatherConditions[Math.floor(Math.random() * 3)]
      },
      night: {
        temperature: Math.floor(Math.random() * 25) - 10,
        condition: weatherConditions[Math.floor(Math.random() * 3) + 2]
      }
    });
  }
  
  return forecast;
}

module.exports = {
  cities,
  generateWeather,
  generateForecast
};