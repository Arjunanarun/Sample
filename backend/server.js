import express from "express";
import cors from 'cors';
import bcrypt from 'bcrypt';
import session from 'express-session';
import jwt from 'jsonwebtoken';
import cookieParser from "cookie-parser";
const app=express();
import loginRoute from './Routes/Login.js';
import mongoose, { mongo } from "mongoose";

app.use(express.json())
app.use(cookieParser())
app.use(cors({
    origin: "http://localhost:5173", 
    credentials:true
}));
app.use(express.urlencoded({extended:true}));
app.use('/log',loginRoute);


mongoose.connect("mongodb+srv://arjunanarun:arjunanarun@cluster143.1rudfyl.mongodb.net/myDatabase?retryWrites=true&w=majority&appName=Cluster143")
.then(()=>{
    console.log('connected to db');
})
.catch((err)=>{
    console.log('error connecting to db',err.message);
})


// app.use(session({
//     secret:"secretkey",
//     resave:false,
//     saveUninitialized:false,
//     cookie:{
//         httpOnly:true,
//         maxAge:100*60*60
//     }
// }))

const PORT=4000;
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
    // const header=req.headers['authorization'];
    // if(!header) return res.status(400).json({message:"No Authrization"});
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
    // try{
    // if(!req.session.user)return res.status(401).json({message:"Unauthorized"});
    res.status(200).json({role:req.user.role});
    // }catch(err){
    //     res.status(500).json({error:err.message})
    // }
})

app.post('/api/product',authMiddleware,async(req,res)=>{
    const{name,category,description,imgurl}=req.body;
    
})

app.listen(PORT,()=>{
    console.log(`server running at ${PORT}`);
})