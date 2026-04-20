import mongoose from "mongoose";
import { User } from "./user.model.js";

const notesSchema = new mongoose.Schema({

    title:{
        type:String,
        required:true,

    },

    content:{
        type:String,
        required:true
    },

    userId:{
        type:mongoose.Schema.ObjectId,
        ref:"User"
    },
    isPublic:{
        type:Boolean,
        default:false
    }


},{timestamps:true})

export const Note = mongoose.model("Note",notesSchema)