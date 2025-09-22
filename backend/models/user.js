import mongoose from "mongoose";

const UserSchema=mongoose.Schema({
    username:{
        type:String,
        unique:true,
        required:[true,'Username Required Schema Error']
    },
    password:{
        type:String,
        required:[true,'Password Required Schema Error'],
    }
})

const User=mongoose.model('User',UserSchema);

export default User;