const express = require("express")
const cors=require("cors")

const connectDB=require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

const app=express()
app.use(cors())
app.use(express.json())

app.listen(5001,()=>{
    console.log("server running on port 5001")
})