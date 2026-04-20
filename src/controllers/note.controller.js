import { Note } from "../models/note.model.js";
import { User } from "../models/user.model.js";


const createNote = async(req,res)=>{
    const {title,content} = req.body

    if(!title || !content){
      return res.status(400).json({
            message:"All fields are required"
        })
    }

    const user =await User.findById(req.user.id)
    

   const createdNote =await Note.create({
        title:title,
        content:content,
        userId:req.user._id
    })

    console.log(createdNote)

    if(!createdNote){
        return res.status(400).json({
            message:"Failed to create a note"
        })
    }

    return res.status(200).json({
        message:"Note is created",
        note:createdNote
    })
    

}

const getUserNotes = async(req,res)=>{
    const user = req.user._id
    console.log(user)

    if(!user){
        return res.status(400).json({
            message:"user not found"
        })
    }

    const allNotes = await Note.find({userId:user})
    if(allNotes.length ===0){
        return res.status(400).json({
            message:"Failed to fetch notes or there are no notes of this user",
            note:[]
            
        })
    }
    console.log(allNotes)

    return res.status(200).json({
        message:"Notes are fetched",
        Notes:allNotes
    })

    
   
}

const updateNotes =async(req,res)=>{
    const {id} = req.params
    console.log("Request body",req.body)

    const {title,content} = req.body



    if(!id){
        return res.status(400).json({
            message:"Note id not found or empty",
            id:id
        })
    }

    if(!title || !content){
        return res.status(400).json({
            message:"Title or Content not found"
        })
    }


    const updatedNote = await Note.findByIdAndUpdate(id,{
        $set:{
            title:title,
            content:content
        }
    },{new:true})



if(!updateNotes){
    return res.status(400).json({
        message:"Failed to update note"
    })
}

return res.status(200).json({
    message:"Note updated Successfully",
    note:updateNotes
    
})


}

const deleteNote =async (req,res)=>{

    const {id} = req.params
    if(!id){
        return res.status(400).json({
            message:"No id found"
        })
    }

    const deletedNote =await Note.findByIdAndDelete(id)

    if(!deletedNote){
        return res.status.json({
            message:"Failed to delete Note"
        })
    }

    return res.status(200).json({
        message:"Deleted Successfully"
    })

}

export {createNote,getUserNotes,updateNotes,deleteNote}