console.clear()

const express = require('express')
const cors = require('cors')

const dotenv = require('dotenv')
dotenv.config()
const connectDB = require('./config/connectDB')
connectDB()

// ------------ Importing files ------------
const urlViewer = require('./middleware/urlViewer')
const verifyJWT = require('./middleware/verifyJWT')
const authRouter = require("./routes/api/authRouter")
const userRouter = require("./routes/api/userRouter")
const noteRouter = require("./routes/api/noteRouter")
//  ----------------------------------------

const app = express()

//  -------------------------------
app.use(cors())
app.use(urlViewer)
app.use(express.urlencoded({ extended: false }))
app.use(express.json())
//  -------------------------------

// ========= Public Routes =========
app.use('/api', authRouter)

// ========= Public Routes and Protected Routes =========
app.use('/api', noteRouter)

// ========= Protected Routes =========
app.use(verifyJWT)
app.use('/api', userRouter)


app.listen(process.env.PORT, () => {
    console.log('Server listening at PORT:',process.env.PORT,'✨')
})



