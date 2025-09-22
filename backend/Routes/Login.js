import express from 'express';
const router=express.Router();
import User from '../models/user.js';
router.get('/',(req,res)=>{
    res.send('Default Route');
})

router.post('/user',async(req,res)=>{
    try{
    const{username,password}=req.body;
    const user=await User.findOne({username:username});
    if(user){
        res.status(403).json({error:'user alredy exixt da'});
    }
    const newUser=new User({
        username:username,
        password:password,
    })
    await newUser.save();
    res.status(201).json({message:`username ${username} and password ${password}`});
    }catch(err){
        console.log("login - error",err.message);
    }
    
})

export default router;