const express = require('express')
const {createToken} = require ('../../utils/jwt')
const bcrypt = require('bcrypt')
const Admin = require('../../models/admin')
const router = require('../login')
const { create } = require('../../models/user')

router.post('/admin-login',async (req,res) => {

    try{
        const{email,password} = req.body

        const userExist =await Admin.findOne({email})
        if(!userExist){
            console.log('Admin not found with email:',userExist.email);
            return res.status(404).json({error:'user not found'});
        }

        console.log('Fteched user with email:',userExist.email);
        console.log('---------comparing password----------')
        const isMatchedPassword =await bcrypt.compare(password, userExist.password)

        if(!isMatchedPassword){

            console.log('password not matched')
            res.status(404).json('invalid password')
        }
        
        console.log('Password matched')

        //jwt payload

        const tokenPayload ={
            id:userExist._id,
            email:userExist.email,
            role:userExist.role
        }
        const token = createToken(tokenPayload);

        //adding to http only cookie
        
        res.cookie('token', token, {
            httpOnly: true,
            secure:  process.env.NODE_ENV === 'production',
            sameSite: 'Lax',
            maxAge: 1000 * 60 * 60, 
        })

        res.status(200).json({
             message:'login successfull',
             email:userExist.email,
             role:userExist.role
        }
     )
        
    }catch(err){
        console.log('Login failed', err)
        res.status(500).json({error:'internal server error'});

    }
})
module.exports = router;