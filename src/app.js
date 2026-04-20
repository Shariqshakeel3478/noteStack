
import express, { json, urlencoded } from 'express'
import cookieParser from 'cookie-parser'

const app = express()
app.use(express.urlencoded({limit:"16kb"}))
app.use(express.json())
app.use(cookieParser())



import userRouter from './routes/user.route.js'
import noteRouter from './routes/note.route.js'
app.use('/api/v1/user',userRouter)
app.use('/api/v1/note',noteRouter)


export {app}