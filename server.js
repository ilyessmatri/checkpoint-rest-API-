const express=require("express")
const app=express()
const connectdb=require('./config/connectDB')
const User=require('./model/user')
require("dotenv").config()
const userRouter=require("./routes/userRoute")

connectdb()
app.use(express.json())
app.use("/user",userRouter)


app.listen(3000,()=>console.log('server is running'))