import express from 'express';
import dotenv from 'dotenv'

dotenv.config()

const app = express();

app.get('/', (req, res) =>{
    res.send("You are on HOME page now.")
})

app.listen(process.env.PORT, ()=>{
    console.log("Server stated!");
    
})