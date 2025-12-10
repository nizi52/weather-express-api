document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('timestamp').textContent = `Данные обновлены: ${new Date().toLocaleString('ru-RU')}`;
    
    loadCities();
    loadDefaultWeather();
    
    document.getElementById('searchBtn').addEventListener('click', performSearch);
    document.getElementById('searchInput').addEventListener('keypress', function(e) {
        if (e.key === 'Enter') performSearch();
    });
    
    document.getElementById('loadBatchBtn').addEventListener('click', loadBatchWeather);
    
    document.getElementById('testCitiesBtn').addEventListener('click', testGetCities);
    document.getElementById('testSearchBtn').addEventListener('click', testSearch);
    document.getElementById('testBatchBtn').addEventListener('click', testBatch);
    
    async function loadCities() {
        try {
            const response = await fetch('/api/weather/cities');
            const data = await response.json();
            
            if (data.success) {
                displayCitiesList(data.cities);
                displayBatchCities(data.cities);
            }
        } catch (error) {
            console.error('Ошибка при загрузке городов:', error);
        }
    }
    
    function displayCitiesList(cities) {
        const citiesList = document.getElementById('citiesList');
        citiesList.innerHTML = '';
        
        cities.forEach(city => {
            const cityElement = document.createElement('div');
            cityElement.className = 'city-item';
            cityElement.innerHTML = `
                <h3>${city.name}</h3>
                <p>${city.country} | ID: ${city.id}</p>
            `;
            
            cityElement.addEventListener('click', () => {
                loadWeather(city.id);
                loadForecast(city.id);
            });
            
            citiesList.appendChild(cityElement);
        });
    }
    
    function displayBatchCities(cities) {
        const batchCities = document.getElementById('batchCities');
        batchCities.innerHTML = '';
        
        const selectedCities = cities.slice(0, 6);
        
        selectedCities.forEach(city => {
            const cityElement = document.createElement('div');
            cityElement.className = 'batch-city';
            cityElement.dataset.id = city.id;
            cityElement.textContent = city.name;
            
            cityElement.addEventListener('click', function() {
                this.classList.toggle('selected');
            });
            
            batchCities.appendChild(cityElement);
        });
    }
    
    async function loadDefaultWeather() {
        await loadWeather(1);
        await loadForecast(1);
    }
    
    async function loadWeather(cityId) {
        const currentWeather = document.getElementById('currentWeather');
        currentWeather.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> Загрузка данных о погоде...</div>';
        
        try {
            const response = await fetch(`/api/weather/city/${cityId}`);
            const data = await response.json();
            
            if (data.success) {
                displayCurrentWeather(data);
            }
        } catch (error) {
            console.error('Ошибка при загрузке погоды:', error);
            currentWeather.innerHTML = '<div class="loading">Ошибка при загрузке данных о погоде</div>';
        }
    }
    
    function displayCurrentWeather(weatherData) {
        const currentWeather = document.getElementById('currentWeather');
        
        let weatherIcon = 'fa-cloud';
        const condition = weatherData.condition.toLowerCase();
        
        if (condition.includes('ясно')) weatherIcon = 'fa-sun';
        else if (condition.includes('облачно')) weatherIcon = 'fa-cloud-sun';
        else if (condition.includes('дождь')) weatherIcon = 'fa-cloud-rain';
        else if (condition.includes('снег')) weatherIcon = 'fa-snowflake';
        else if (condition.includes('гроза')) weatherIcon = 'fa-bolt';
        else if (condition.includes('туман')) weatherIcon = 'fa-smog';
        
        currentWeather.innerHTML = `
            <div class="weather-header">
                <div>
                    <div class="city-name">${weatherData.city.name}</div>
                    <div class="country">${weatherData.city.country}</div>
                </div>
                <div class="coordinates">
                    Широта: ${weatherData.city.coordinates.lat.toFixed(4)}<br>
                    Долгота: ${weatherData.city.coordinates.lon.toFixed(4)}
                </div>
            </div>
            
            <div class="temperature">${weatherData.temperature.current}${weatherData.temperature.unit}</div>
            <div class="condition">
                <i class="fas ${weatherIcon}"></i> ${weatherData.condition}
            </div>
            
            <div class="weather-details">
                <div class="detail-item">
                    <i class="fas fa-temperature-low"></i>
                    <div>
                        <div class="detail-value">${weatherData.temperature.feelsLike}°C</div>
                        <div class="detail-label">Ощущается как</div>
                    </div>
                </div>
                
                <div class="detail-item">
                    <i class="fas fa-tint"></i>
                    <div>
                        <div class="detail-value">${weatherData.humidity}%</div>
                        <div class="detail-label">Влажность</div>
                    </div>
                </div>
                
                <div class="detail-item">
                    <i class="fas fa-tachometer-alt"></i>
                    <div>
                        <div class="detail-value">${weatherData.pressure} мм</div>
                        <div class="detail-label">Давление</div>
                    </div>
                </div>
                
                <div class="detail-item">
                    <i class="fas fa-wind"></i>
                    <div>
                        <div class="detail-value">${weatherData.wind.speed} м/с</div>
                        <div class="detail-label">Ветер ${weatherData.wind.direction}</div>
                    </div>
                </div>
            </div>
            
            <div class="update-time">
                <small>Обновлено: ${new Date(weatherData.updatedAt).toLocaleString('ru-RU')}</small>
            </div>
        `;
    }
    
    async function loadForecast(cityId) {
        const forecastContainer = document.getElementById('forecastContainer');
        forecastContainer.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> Загрузка прогноза...</div>';
        
        try {
            const response = await fetch(`/api/weather/forecast/${cityId}`);
            const data = await response.json();
            
            if (data.success) {
                displayForecast(data);
            }
        } catch (error) {
            console.error('Ошибка при загрузке прогноза:', error);
            forecastContainer.innerHTML = '<div class="loading">Ошибка при загрузке прогноза</div>';
        }
    }
    
    function displayForecast(forecastData) {
        const forecastContainer = document.getElementById('forecastContainer');
        forecastContainer.innerHTML = '';
        
        forecastData.forecast.forEach(day => {
            const dayElement = document.createElement('div');
            dayElement.className = 'forecast-day';
            
            const date = new Date(day.date);
            const dayNames = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
            const monthNames = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
            
            dayElement.innerHTML = `
                <div class="forecast-date">
                    ${dayNames[date.getDay()]}, ${date.getDate()} ${monthNames[date.getMonth()]}
                </div>
                <div class="forecast-temp">
                    ${day.day.temperature}°C
                </div>
                <div class="forecast-condition">
                    ${day.day.condition}
                </div>
                <div class="forecast-night">
                    Ночь: ${day.night.temperature}°C
                </div>
            `;
            
            forecastContainer.appendChild(dayElement);
        });
    }
    
    async function performSearch() {
        const searchInput = document.getElementById('searchInput');
        const query = searchInput.value.trim();
        
        if (query.length < 2) {
            alert('Введите минимум 2 символа для поиска');
            return;
        }
        
        const searchResults = document.getElementById('searchResults');
        searchResults.innerHTML = '<div class="loading"><i class="fas fa-spinner fa-spin"></i> Поиск...</div>';
        
        try {
            const response = await fetch(`/api/weather/search?q=${encodeURIComponent(query)}`);
            const data = await response.json();
            
            if (data.success && data.results.length > 0) {
                searchResults.innerHTML = '';
                
                data.results.forEach(city => {
                    const cityElement = document.createElement('div');
                    cityElement.className = 'city-item';
                    cityElement.innerHTML = `
                        <h3>${city.name}</h3>
                        <p>${city.country} | ID: ${city.id}</p>
                    `;
                    
                    cityElement.addEventListener('click', () => {
                        loadWeather(city.id);
                        loadForecast(city.id);
                        searchInput.value = '';
                        searchResults.innerHTML = '';
                    });
                    
                    searchResults.appendChild(cityElement);
                });
            } else {
                searchResults.innerHTML = '<div class="loading">Городы не найдены</div>';
            }
        } catch (error) {
            console.error('Ошибка при поиске:', error);
            searchResults.innerHTML = '<div class="loading">Ошибка при поиске</div>';
        }
    }
    
    async function loadBatchWeather() {
        const selectedCities = document.querySelectorAll('.batch-city.selected');
        
        if (selectedCities.length === 0) {
            alert('Выберите хотя бы один город');
            return;
        }
        
        const cityIds = Array.from(selectedCities).map(city => parseInt(city.dataset.id));
        
        try {
            const response = await fetch('/api/weather/batch', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ cityIds: cityIds })
            });
            
            const data = await response.json();
            
            if (data.success) {
                displayApiResults(data);
                alert(`Загружена погода для ${data.count} городов. Результаты в консоли API.`);
            }
        } catch (error) {
            console.error('Ошибка при массовой загрузке:', error);
            alert('Ошибка при загрузке данных');
        }
    }
    
    async function testGetCities() {
        try {
            const response = await fetch('/api/weather/cities');
            const data = await response.json();
            displayApiResults(data);
        } catch (error) {
            console.error('Ошибка теста:', error);
            displayApiResults({ error: error.message });
        }
    }
    
    async function testSearch() {
        try {
            const response = await fetch('/api/weather/search?q=мос');
            const data = await response.json();
            displayApiResults(data);
        } catch (error) {
            console.error('Ошибка теста:', error);
            displayApiResults({ error: error.message });
        }
    }
    
    async function testBatch() {
        try {
            const response = await fetch('/api/weather/batch', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ cityIds: [1, 2, 3] })
            });
            
            const data = await response.json();
            displayApiResults(data);
        } catch (error) {
            console.error('Ошибка теста:', error);
            displayApiResults({ error: error.message });
        }
    }
    
    function displayApiResults(data) {
        const apiResults = document.getElementById('apiResults');
        apiResults.textContent = JSON.stringify(data, null, 2);
    }
});