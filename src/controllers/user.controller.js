import { User } from "../models/user.model.js";
import jwt from 'jsonwebtoken'

const getAccessandRefreshToken = async(userId)=>{
    
    const user =await User.findById(userId)

    const refreshToken =await user.generateRefreshToken()
    const accessToken =await user.generateAccessToken()

    user.refreshToken = refreshToken
    user.save({validateBeforeSave:true})


    return {refreshToken,accessToken}


}

// register Controller
const registerUser =async (req,res)=>{

    const {username,email,password} = req.body

    if(!username || !email || !password){
       return res.status(400).json({
            message:"All fields are required"
        })
    }

   

  const createUser =await User.create({
        username:username,
        email:email,
        password:password
    })

    if(!createUser){
       return res.status(400).json({
            message:"User creation is not successful"
        })
    }

    const user =await User.findById(createUser._id).select("-password")

  return  res.status(200).json({
        message:"User Created Successfully",
        user: user
    })

}

// login controller
const loginUser = async(req,res)=>{
    // user apni info dega . email password
    // dono check kiye jaege ke empty to nhi
    // dono ko match karwaya jaega
    // password ko match karwaya jaega
    // phir access aur refresh token create hoge 
    // refresh token db me bheja jaega
    // access token response me bheja jaega cookie me 
    
const {email,password} = req.body

if(!email || !password){
    return res.status(400).json({
        message:"All fields are required"
    })
}


const user =await User.findOne({email})
if(!user){
    return res.status(400).json({
        message:"User with this email is not found"
    })
}

//verify password

const checkingPassword =await user.isPasswordCorrect(password)
if(!checkingPassword){
    return res.status(400).json({
        message:"Password Incorect"
    })
}


const {accessToken,refreshToken} =await getAccessandRefreshToken(user._id)

const options ={
    httpOnly:true,
    secure:true
}

if(!accessToken && !refreshToken){
    return res.status(400).json({
        message:"Tokens not generated"
    })
}


return res.status(200).cookie("accessToken",accessToken,options).cookie("refreshToken",refreshToken,options).json({
    message:"User loggedin Successfully",
    user:user,
    accessToken:accessToken
})





}


const refreshAccessToken = async(req,res)=>{
    const token = req.cookies.refreshToken;

    if(!token){
       return res.status(400).json({
            message:"Token not found"
        })
    }

    const decodedToken =await jwt.verify(token,process.env.REFRESH_TOKEN_SECRET)
if(!decodedToken){
   return res.status(400).json({
        message:"failed to decode the token"
    })
}

const user = await User.findById(decodedToken._id)
if(!user){
    return res.status(400).json({
        message:"Failed to get user"
    })
}

if(user.refreshToken !== token){
    return res.status(400).json({
        message:"Invalid token"
    })
}

const {accessToken,refreshToken} = getAccessandRefreshToken(decodedToken._id)

user.refreshToken = refreshToken

await user.save({validateBeforeSave:true})

return res.status(200).cookie("AccessToken",accessToken).cookie("Refresh Token",refreshToken).json({
    message:"Token refreshed"
})



}


const logoutUser = async(req,res)=>{
   
    await User.findByIdAndUpdate(req.user._id,{
        $set:{refreshToken:undefined}
    })

    if(!req.user){
        return res.status(400).json({
            message:"User not found"
        })
    }
   
    const options = {
        httpOnly:true,
        secure:true
    }

    res.status(200).clearCookie("accessToken").clearCookie("refreshToken").json({
        message:"User loggedout"
    })
}




    







export {registerUser,loginUser,logoutUser}