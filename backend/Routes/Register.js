import User from '../models/user.js';
import express from 'express';
import bcrypt from 'bcrypt';
const router=express.Router();

router.post('/',async(req,res)=>{
    try{
        const{username,email,password,mobilenum}=req.body;
        const exuser= await User.findOne({username:username});
        if(exuser){
            return res.status(409).json("User alredy exist"); //409 for duplicates
        }
        const regUser=new User({
            username:username,
            email:email,
            password: await bcrypt.hash(password,10),
            mobile:mobilenum
        })
        console.log("hashed password is :",regUser.password);
        regUser.save();
        res.status(201).json("super registered");
    }catch(err){
        if (err.code === 11000) {
    return res.status(400).json({ message: "Username or email already exists" });
  }
        console.log("error on register is ",err);
    }
})

export default router;
