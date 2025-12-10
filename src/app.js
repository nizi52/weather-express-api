const express = require('express');
const weatherRoutes = require('./routes/weather.routes');
const logger = require('./middleware/logger');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(logger);

app.use(express.static('src/public'));

app.use('/api/weather', weatherRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Маршрут не найден' });
});

module.exports = app;