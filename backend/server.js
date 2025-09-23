import express from "express";
import cors from 'cors';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import cookieParser from "cookie-parser";
const app=express();
import dotenv from 'dotenv';
import loginRoute from './Routes/Login.js';
import {DatabaseConnect} from './config/db.js'; //importing named funcitons

dotenv.config();  //load env file to use the values
const PORT=process.env.PORT || 5000;
DatabaseConnect(); // Establish Database Connection

app.use(express.json()) // for Parsing the Request and Response
app.use(cookieParser()) 
app.use(express.urlencoded({extended:true})); // for Reading data from url form
app.use(cors({
    origin: "http://localhost:5173", 
    credentials:true
})); //Cross Origin Resource sharing

//Routes for Different Funtions
app.use('/log',loginRoute);  


const hashpass=await bcrypt.hash("1234",10);
const users=[{ph:7539930055 ,  password : hashpass }];

app.post('/api/login',async(req,res)=>{
    const{ph,pass}=req.body;

    try{
        const user=users.find(u=>u.ph==ph);
        if(!user) return res.status(400).json({message:"User not Found"});
        const match=await bcrypt.compare(pass.toString(),user.password);
        if(!match){
          return res.status(404).json({message:"password not match"});
        }
        const token=jwt.sign({role:"Admin"},"12345",{expiresIn:"1h"});
        res.cookie("token",token,{
            httpOnly:true,
            secure:false,
            sameSite:"lax",
            maxAge:60*100*60
        })
        return res.status(200).json({token});
       
    }catch(err){
        console.log(`error is : ${err.message}`);
    }
})

const authMiddleware=(req,res,next)=>{
    const token=req.cookies.token;
    if(!token)return res.status(400).json({message:"no token present"});

    try{
         const decoded=jwt.verify(token,"12345");
    req.user=decoded;
    next();
    }catch(err){
        res.status(403).json({error:err.message});
    }
}

app.get('/api/role',authMiddleware,async(req,res)=>{
    res.status(200).json({role:req.user.role});
})

app.post('/api/product',authMiddleware,async(req,res)=>{
    const{name,category,description,imgurl}=req.body;
    
})

app.listen(PORT,()=>{
    console.log(`server running at ${PORT}`);
})