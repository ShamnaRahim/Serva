
const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const users = require('../models/user');
const Provider = require('../models/provider');
const Customer = require('../models/customer');


router.post('/signup', async (req, res) => {
  try {
    const { firstname, lastname,address, role, dob, phone, email, password } = req.body;

    // Check if user already exists
    const existingUser = await users.findOne({ email});
    console.log('exsisting user found---->',existingUser)
    console.log('the user role from selecting page:',role)
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const fullName = `${firstname} ${lastname}`;

    //🔹 This is where data is saved into the users collection.
   const newUser = await users.create({
    name:firstname,
    address,
    role,
    email,
    password:hashedPassword
   })

    // Create in provider/customer collections
    

    if (role === 'service-provider') {
      await Provider.create({
        providerId: newUser._id,
        name: fullName,
        address,
        dob,
        phone,
        role,
        email,
      });
    } else if (role === 'customer') {
      await Customer.create({
        customerId: newUser._id,
        name: fullName,
        role,
        address,
        phone,
        email,
        
      });
    }
    console.log('---------Signup succesfull---------')
    console.log('with user id:==>',newUser._id)
    res.status(201).json({ message: 'User registered successfully', name: firstname, role:role,userId: newUser._id });

  } catch (err) {
    console.error('Signup error:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;






/*const express = require ('express')
const router = express.Router();
const {getDB} = require('../config/connection')
const bcrypt = require('bcrypt')
router.post('/signup', async (req,res) =>{

    try{
        const db = getDB();  // from your connection.js

        const {firstname,lastname,role,address,dob,phone,email,password} = req.body;
        const hashedPassword = await bcrypt.hash(password,10); // 10 = salt rounds
        //insert into users collection
        const userResult = await db.collection('users').insertOne({
            firstname,
            lastname,
            role,
            address,
            dob,
            phone,
            email,
            password :hashedPassword,// hash this in production
            createdAt: new Date()
        })

        if(role == 'service-provider'){
            await db.collection('provider').insertOne({
            providerId : userResult.insertedId,
            name:`${firstname} ${lastname}`,
            role,
            address,
            dob,
            phone,
            email,
            password :hashedPassword,// hash this in production
            JoinedAt: new Date()
            })
        }
        if(role == 'customer'){
            await db.collection('customer').insertOne({
                customerId:userResult.insertedId,
                name:`${firstname} ${lastname}`,
                role,
                address,
                phone,
                email,
                password:hashedPassword,
                joinedAt: new Date()
            })
        }
        res.status(201).json({messege:'user registered successfully',name:firstname,role:role});

    }catch(err){
        console.error('signup error:',err);
        res.status(500).json({error: 'internal server error'})
         
    }
})
module.exports =router;*/