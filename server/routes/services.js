// routes/services.js
const express = require('express');
const router = express.Router();
const path =  require('path')
router.get('/', (req,res)=>{
    const  data  = [
            {
            title:'House Cleaning',
            des:'affordable',
            image:'http://localhost:5000/assets/cleaning.jpg'
            },
             {
            title:'Beauty&Wellness',
            des:'affordable',
            image:'http://localhost:5000/assets/cleaning.jpg'
            },
             {
            title:'House Cleaning',
            des:'affordable',
            image:'http://localhost:5000/assets/cleaning.jpg'
            },
             {
            title:'Beauty&Wellness',
            des:'affordable',
            image:'http://localhost:5000/assets/cleaning.jpg'
            },
             {
            title:'House Cleaning',
            des:'affordable',
            image:'http://localhost:5000/assets/cleaning.jpg'
            },
             {
            title:'Beauty&Wellness',
            des:'affordable',
            image:'http://localhost:5000/assets/cleaning.jpg'
            }
        ]
    res.json(data)
});
module.exports =router;

