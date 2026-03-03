import mongoose  from "mongoose"
const userSchema = new mongoose.Schema({
    name:String,
    email:{type:String,unique:true},
    password:String,
    role:{type:String,enum:['user','admin'],default:'user'},
    sqlId:{type:Number},

},{timestamps:true});

export const UserMongo = mongoose.model('User',userSchema)