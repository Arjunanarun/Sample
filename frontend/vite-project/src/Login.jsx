import React from 'react';
import{useState,useEffect} from 'react';
import './Login.css';
import axios from 'axios';  

const BaseUrl="http://localhost:4000/api/";
const Login = () => {
    const[ph,setPh]=useState(null);
    const[pass,setPass]=useState(null);
    const[role,setRole]=useState(null);

        const Auth=async()=>{
            try{
                const res= await axios.post(BaseUrl+"login",{
                ph,
                pass
            },{withCredentials:true});
            console.log("the response is",res.data.token)
            }catch(err){
                console.log("error Occured", err.response.data);
            } 
        }

        const Role=async()=>{
            try{
                const res=await axios.get(BaseUrl+"role",{
                    withCredentials:true,
                });
                console.log(res.data.role);
            }catch(err){
                console.log("role error",err.message);
            }  
        }
        
  return (
    <>
    <div className='login'>
    <div className="login-container">
        <p className="label">Enter Mobile Number</p>
        <input 
        type='text'
        required={true}
        className='login-ph-num'
        placeholder='Enter Mobile Number'
        onChange={(e)=>setPh(e.target.value)}
        ></input>

        <p className="label">Enter Password</p>
        <input
        type='password'
        required={true}
        className='login-pass'
        placeholder='Enter Password'
        onChange={(e)=>{setPass(e.target.value)}}
        ></input>

        <button className="submit" onClick={Auth}>Submit</button>
        <button onClick={Role}>get role</button>
    </div>
    </div>
    </>
  )
}

export default Login