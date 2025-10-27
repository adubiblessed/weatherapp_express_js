const mongoose = require('mongoose');

const weatherSchema = new mongoose.Schema(
    {
        date: {
            type: Date,
            required: true
        },
        city: { 
            type: String,
            required: true
        },
        temperature: {
            type: Number,
            required: true  
        },
        condition: {
            type: String,
            required: true
    },
    },
    {timestamps: true}
);

module.exports = mongoose.model('Weather', weatherSchema);