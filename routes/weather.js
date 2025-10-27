const express = require('express');
const router = express.Router();
const weatherController = require('../controllers/weatherController');

router.get('/', weatherController.getWeather); 
router.get('/:date', weatherController.getWeatherDate); 
router.post('/', weatherController.postWeather); 
router.get('/live/:city', weatherController.getLiveWeather); 



module.exports = router