const express = require ('express')
const {createToken} = require('../utils/jwt')
const router = express.Router();
const users = require('../models/user')
const provider = require('../models/provider')
const bcrypt = require('bcrypt');
const providerProfile = require('../../server/models/provider')

router.post('/login',async (req,res) => {

    try{
        
        const {email,password,role} = req.body

        //check in users collection
       let userExist = await users.findOne({email})
      
        console.log('recieved login request from:',email)
        console.log('the selected user role:', role)

        if(!userExist){
            return res.status(404).json({error:'user not found'})
        }

        const isMatchedPassword = await bcrypt.compare(password,userExist.password);

        if(!isMatchedPassword){
            return res.status(401).json({error:'invalid password'});
        }

        console.log('user role in DB:', userExist.role);
        console.log('role from client:', role);

       if(userExist.role!== role){
        return res.status(403).json({error:`access blocked.The account is registered as ${userExist.role}`})
       }
       let isProfileComplete = false
       if(userExist.role == 'service-provider'){
        const providerDoc = await provider.findOne({email:userExist.email}) 
        console.log('fetched porvider details:',providerDoc)
        console.log('is profile cpmlete from db:',providerDoc?.isProfileComplete)
        
        if(!providerDoc){
            console.log('no provider found in the email to check profile status')
            return res.status(404).json({message:'no provider found in the email'})
        }
         isProfileComplete = providerDoc.isProfileComplete
       }
         // ✅ JWT payload
            const tokenPayload = {
            id: userExist._id,
            email: userExist.email,
            role: userExist.role,
            name: userExist.firstname || userExist.name,
            isProfileComplete: isProfileComplete
            };

            const token = createToken(tokenPayload);

            // ✅ Send token in HttpOnly cookie
            res.cookie('token', token, {
            httpOnly: true,
            secure:  process.env.NODE_ENV === 'production', // auto true in production, // set true in production (HTTPS)
            sameSite: 'Lax',
            maxAge: 1000 * 60 * 60, // 1 hour
            });

        // Send user data (like role) back
        res.status(200).json({
            message:'Login successfull',
            userId:userExist._id,
            role:userExist.role,
            name: userExist.firstname || userExist.name,
            profile_status: isProfileComplete
        })
        
    }catch(err){
        console.error('Login error:',err)
        res.status(500).json({error:'internal server error',})
    }
})
module.exports = router;


/* let userExist;
       if(role === 'customer'){
            userExist = await customerModel.find({email})
       }else if(role === 'service-provider'){
        userExist = await providerModel.find({email})
       }else{
        return res.status(400).json({error:'invalid role'})
       }*/