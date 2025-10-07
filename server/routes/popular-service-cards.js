const express = require('express');
const router = express.Router();
const {getDB} = require ('../config/connection')
const path =  require('path')

router.get('/', (req,res) => {
    const {segment} = req.query;
    let data = [];
    if(segment == 'home'){
        data = [
             { name: 'Albert', des: 'Pest control', image: 'http://localhost:5000/assets/usericon.jpg' },
             { name: 'Sara', des: 'House Cleaning', image: 'http://localhost:5000/assets/usericon.jpg' }
        ];    
    }else if( segment == 'dailyhelp'){
        data = [
            { name: 'Albert', des: 'Deep cleaning', image: 'http://localhost:5000/assets/usericon.jpg' },
            { name: 'Sara', des: 'House Cleaning', image: 'http://localhost:5000/assets/usericon.jpg' }
        ]
    }else if(segment == 'maintanance'){
        data = [
            { name: 'Albert', des: 'plumper', image: 'http://localhost:5000/assets/usericon.jpg' },
            { name: 'Sara', des: 'inverter/battery service', image: 'http://localhost:5000/assets/usericon.jpg' }
        ]
    }else if(segment == 'beauty'){
        data = [
            { name: 'Albert', des: 'Hair cutting', image: 'http://localhost:5000/assets/usericon.jpg' },
            { name: 'Sara', des: 'spa & body care', image: 'http://localhost:5000/assets/usericon.jpg' }
        ]
    }
    res.json (data)
});

module.exports = router;