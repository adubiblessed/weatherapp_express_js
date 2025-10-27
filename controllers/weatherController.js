const Weather = require('../models/weather');

const weatherapikey = process.env.WEATHER_API_KEY;

async function fetchWeatherData(location) {
    const weather_api_url = `https://api.weatherapi.com/v1/current.json?key=${weatherapikey}&q=${location}`;
    try{
        const response = await fetch(weather_api_url);
        const data = await response.json()

        console.log('City:', data.location.name);
        console.log('Temperature:', data.current.temp_c, '°C');
        console.log('Condition:', data.current.condition.text);
        //console.log(data)
        return data;
    } catch(error){
        console.error('Error fetching weather:', error);
    }
}


const getWeather = async (req,res) => {
    try {
        const weatherData = await Weather.find();
        res.status(200).json({
            status: 'success',
            data: {
                weatherData
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
}

const getWeatherDate = async (req,res) => { 
    //fetch all weather data for a specific date from the database
    try {
        const dateParam = req.params.date; // Expecting date in 'YYYY-MM-DD' format
        const date = new Date(dateParam);
        const nextDate = new Date(date);
        nextDate.setDate(nextDate.getDate() + 1);
        const weatherData = await Weather.find({
            date: {
                $gte: date,
                $lt: nextDate
            }
        });
        res.status(200).json({
            status: 'success',
            data: {
                weatherData
            }
        });


    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
}



const postWeather = async (req,res) => {
    console.log('Incoming body:', req.body);
    try {

        const city = req.body.city;

        if (!city) {
            return res.status(400).json({ message: 'City is required' });
        }
        console.log(city);
        const weather = await fetchWeatherData(city)

        const newWeather = new Weather({
            date: new Date(),
            city: weather.location.name,
            temperature: weather.current.temp_c,
            condition: weather.current.condition.text
        });

        await newWeather.save();

        res.status(200).json({
            status: 'success',
            message: 'Weather data saved successfully',
            data: {
                newWeather
            }
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Server error' });
    }
}



const getLiveWeather = async (req,res) => {
    try {
        const city = req.params.city;
        console.log(city);
        const weather = await fetchWeatherData(city)
        res.status(200).json({
            status: 'success',
            data: {
                weather
            }
        });
    } catch (err) {
        console.error('Error fetching weather:', error);
        res.status(500).json({ message: 'Server error' });
    }
}

module.exports = {
    getWeather,
    getWeatherDate,
    postWeather,
    getLiveWeather
}