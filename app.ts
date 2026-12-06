import express from 'express'
import ErrorHandler from './src/middlewares/ErrorHandler.js'
import userRouter from './src/modules/users/user.route.js'


const app = express()

app.use(express.json())

app.use("/api/auth", userRouter)

app.get("/", (req, res) =>{
    res.json({
        status: true,
        massage: 'Server is Running Good!'
    })
})

app.use(ErrorHandler)
export default app;