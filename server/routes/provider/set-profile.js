const express = require('express')
const router = express.Router()
const authMiddleWare = require('../../utils/authentication')
const provider = require('../../models/provider')
const user = require('../../models/user')
const mongoose = require('mongoose')
const e = require('express')
const ObjectId = mongoose.Types.ObjectId;

router.put('/set-profile',authMiddleWare,async (req,res)=>{
    
   const {profile} = req.body
   const userId = req.user.id;
   console.log('&&&Provider collection ID:&&&',userId)

   if(!profile){
     return res.status(400).json({message:'profile data is missing'})
   }
     

   try{
         const existingProvider = await provider.findOne({providerId:new ObjectId(userId)})
          console.log("🔔 Received profile update request from user:", userId);
         console.log('provider exist:',existingProvider)

         if(!existingProvider){
            console.log('no provider found with Id',userId)
           return res.status(404).json({message:'no provider found'})
         }

         //update the profile filed
         console.log("📝 Updating profile with:", JSON.stringify(profile, null, 2));

         existingProvider.profile = profile;//is assigning the profile object (likely from the request body) to the profile field of an existing provider document fetched from the database.
         existingProvider.isProfileComplete = true;//mark the isProfileComplete : true
         existingProvider.markModified('profile');
         await existingProvider.save();//save the updated document

         res.json({
            message:'upadted succesfully',
            provider:existingProvider
         });

         /*const updatedProvider = await provider.findByIdAndUpdate(
  existingProvider._id,
  {
    profile,
    isProfileComplete: true
  },
  { new: true }
);
*/

       
   }catch(error){
         console.error("error updating provider:",error)
         res.status(500).json({message:"server error"})
   }


})
module.exports = router;