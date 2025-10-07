const { default: mongoose } = require("mongoose");
const bcrypt = require('bcrypt');


const adminSchema = new mongoose.Schema({
    email:{type:String, unique:true, required:true},
    password:{ type:String, required:true},
    role: {type:String, default:'admin'}
});

//before saving to db password should be hashed

adminSchema.pre('save',async function(next){
    if(!this.isModified('password')) return next();
    this.password =await bcrypt.hash(this.password, 10)
    next();
})

//comaprePassword method defining

adminSchema.method.comparePassword = function(password){
    return bcrypt.compare(password, this.password)
}
module.exports = mongoose.model('admin',adminSchema)