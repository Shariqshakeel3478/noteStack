import mongoose from "mongoose";
import { DB_Name } from "../constants.js";


const connectDB = async()=>{
    try {
        const connection =await mongoose.connect(`${process.env.MONGODB_URI}/${DB_Name}`);

      console.log("MongoDB Connected",connection.connection.host)

    } catch (error) {
        console.log("MongoDB Connection error",error)
    }
}

export default connectDB
