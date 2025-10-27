const express = require('express');

const app = express()
app.use(express.json());

const weatherRouter = require('./routes/weather')

app.use('/api/v1/weather', weatherRouter);

module.exports = app;