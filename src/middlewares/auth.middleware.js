import jwt from 'jsonwebtoken'
import { User } from '../models/user.model.js';

export const verifyJWT = async(req,res,next)=>{

    try {
       
        const token = req.cookies?.accessToken || req.header("Authorization")?.replace("Bearer ","");
       
        if(!token){
           return res.status(400).json({
                message:"Unauthorized or not logged in"
            })
        }
    
        const decodedToken =await jwt.verify(token,process.env.ACCESS_TOKEN_SECRET)
      
    
    
        const user =await User.findById(decodedToken?.id).select("-password -refreshToken")
    
        if(!user){
          return  res.status(400).json({
                message:"Failed to get user at auth"
            })
        }
    
        req.user = user

        next()
    } catch (error) {
        console.log(error)
        return res.status(400).json({

            message:"Middleware Error"
        })
    }


}

