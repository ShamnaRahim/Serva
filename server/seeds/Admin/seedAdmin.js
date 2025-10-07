const mongoose = require('mongoose')
const {connectDB} = require('../../config/connection')
const Admin = require('../../models/admin');
const { create } = require('../../models/user');

async function seedAdmin(){
    try{
        await connectDB();

        const adminEmail = 'adminservahello23@gmail.com';
         //check if admin already exist

         const existingAdmin =await Admin.findOne({email:adminEmail});
         if(existingAdmin){
            console.log('Admin already exist');
            console.log('existingEmail:',adminEmail);
            process.exit(0)
         }

         const newAdmin = new Admin({
            email:adminEmail,
            password:'adminServa@0987',
            role:'admin'
         });

         await newAdmin.save();
         console.log('New admin added succesfully');
         process.exit(0);

    }catch(err){
        console.log('error seeding admin:', err);
        process.exit(1);
    }
}
seedAdmin();