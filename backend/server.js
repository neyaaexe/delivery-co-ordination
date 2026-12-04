const express = require("express")
const cors=require("cors")

const app = express();  

const connectDB=require("./config/db")
const dotenv=require("dotenv")
dotenv.config()
connectDB()

const errorhandling=require("./middleware/errorhandling")
app.use(errorhandling)


app.use(cors())
app.use(express.json())

const userRoutes = require ("./routes/authRoutes")
const authRoutes = require("./routes/authRoutes");

app.use("/api/users", userRoutes);

app.use("/api/auth", authRoutes);

app.listen(5001,()=>{
    console.log("server running on port 5001")
})