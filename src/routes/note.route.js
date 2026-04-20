import { Router } from "express";
import { createNote,getUserNotes, updateNotes,deleteNote } from "../controllers/note.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";


const router = Router();

router.route('/create-note').post(verifyJWT,createNote)
router.route('/get-user-notes').post(verifyJWT,getUserNotes)
router.route('/update-notes/:id').post(verifyJWT,updateNotes)
router.route('/delete-note/:id').post(verifyJWT,deleteNote)

export default router;