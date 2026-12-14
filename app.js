const express = require('express');
const router = require('./router/userRouter');
const { connectDB } = require('./db');
// changes
const Session = require('express-session');

const app = express()

connectDB()

app.set("view engine", "ejs")

app.use(express.json())

app.use(express.urlencoded({extended:true}))

app.use(Session({
    secret:"test",
    resave:false,
    saveUninitialized:false
}))

app.use("/",router)

app.listen(4000,()=>{
    console.log("running...");
})