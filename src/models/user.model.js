import mongoose from "mongoose";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const userSchema = new mongoose.Schema({

username:{
    type:String,
    required:true,
    unique:true
},
email:{
    type:String,
    required:true,
    unique:true
},
password:{
    type:String,
    required:[true,"Password is required"]
}

},{timestamps:true})


userSchema.pre("save",async function(){
    if(!this.isModified("password")) return 
    const hashedPass = await bcrypt.hash(this.password,10)
   this.password = hashedPass
})

userSchema.methods.isPasswordCorrect = async function(password){
  const comparedPass = await bcrypt.compare(password,this.password)
  return comparedPass

}

userSchema.methods.generateAccessToken = async function(){

  return await jwt.sign({
id:this._id,
        username:this.username,
        email:this.email,

    },process.env.ACCESS_TOKEN_SECRET,{expiresIn:process.env.ACCESS_TOKEN_EXPIRY})

}

userSchema.methods.generateRefreshToken = async function(){

  return await jwt.sign({
id:this._id

    },process.env.REFRESH_TOKEN_SECRET,{expiresIn:process.env.REFRESH_TOKEN_EXPIRY})

}


export const User = mongoose.model("User",userSchema)