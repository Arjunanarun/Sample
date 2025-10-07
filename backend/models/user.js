import mongoose from "mongoose";

const UserSchema=mongoose.Schema({
    username:{
        type:String,
        unique:true,
        required:[true,'Username Required Schema Error']
    },
    password:{
        type:String,
        // required:[true,'Password Required Schema Error'],
    },
    email:{
        type:String,
        required:[true,'Email is Required Schema Error'],
        unique:[true,'Email already Exist Schema Error'],
    },
    role:{
        type:String,
        enum:["User","Admin"]
    },
    mobile:{
        type:Number,
    },
    cart:[ //array of cart items
        {
            product:{ type:mongoose.Schema.Types.ObjectId, ref:"product"},
            quantity:{type:Number ,min: 1}
        }
    ],
    orders:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"order"
        }
    ],
    profileImage:{
        url:{type:String},
        alt:{type:String}
    },
    otp:{
        type:String,
    },
    otp_expiry:{
        type:Date,
    }
},
{
    timestamps:true,
}
);

const User=mongoose.model('User',UserSchema);

export default User;