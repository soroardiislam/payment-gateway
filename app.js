import express from "express"
import dotenv from  "dotenv"
import connectDB from "./utils/db.js";

const app = express();
dotenv.config();







app.listen(process.env.PORT, ()=>{
     connectDB();

})