const mongoose = require('mongoose');


const providerSchema = new mongoose.Schema({
  providerId: mongoose.Types.ObjectId,
  name: {type:String, required:true},
  //role: {type:String, required: true, enum:['customer','service-provider']},
  address: {type: String, required:true},
  dob: {type:Date, required: false},
  phone: {type: String, required:false},//for authentication
  email: {type:String, required: true},
  //for customer view
  profile:{
    profileImage:{type:String},
    profileName:{type:String},
    bio:{type:String},
    experience:{type:String},
    contactEmail:{type:String,required: false},
    contactPhone:{type:String, required:false},
    locations:[
      {
      country: String,
      city: String,
      zipcode:String,
    }
  ],
  services:[
    {
      serviceCategory:{type:String, required:false},
      serviceName:[{type:String, required:false}],
      pricingType:{type:String,enum:['hourly', 'flat'], required:false,},
      flatPrice:{type:Number, required:false},
      ratePerHour:{type:Number, required:false}
    }
  ]
  },
  protfolio:[
    {
  title:{type:String},
  description:{type:String},
  imageUrl:{type:String},
  projectLink:{type:String},
  addedAt:{type:Date, default:Date.now}
  }
],
isProfileComplete:{
    type: Boolean,
    default: false
  },
  isVerified:{type:Boolean, default:true },
  joinedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('provider', providerSchema);
