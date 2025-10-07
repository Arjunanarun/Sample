import React, { useContext } from 'react';
import { useState, useEffect, useRef } from 'react';
import './Login.css';
import axios from 'axios';
import { AuthContext } from './Context/AuthContext';
const BaseUrl = import.meta.env.VITE_API_URL;

const Login = () => {
    const [username, setUsername] = useState("");
    const [password, setPass] = useState("");
    const [mobilenum, setMobilenum] = useState("");
    const [email, setEmail] = useState("");

    const { user, login } = useContext(AuthContext);

    const Auth = async () => {
        try {
            const res = await axios.post(BaseUrl + "login", {
                username,
                email,
                mobilenum,
                password,
            }, { withCredentials: true });
            login(username);
            console.log("the response is", res.data.token)
        } catch (err) {
            console.log("error Occured", err.response.data);
        }
    }

    const Oauth=async()=>{
        try{
            console.log( BaseUrl + "auth/google")
            window.location.href = BaseUrl + "auth/google";
            
        }catch(err){
            console.log(err.message)
        }
    }

    return (
        <>
            <p>{user ? `${user}` : `no user`}</p>
            <div className='login'>
                <div className="login-container">
                    <p className="label">Enter username</p>
                    <input
                        type='text'
                        required={true}
                        className='login-username'
                        placeholder='Enter username'
                        onChange={(e) => setUsername(e.target.value)}
                    ></input>

                    <p className="label">Enter email</p>
                    <input
                        type='text'
                        required={true}
                        className='login-email'
                        placeholder='Enter email'
                        onChange={(e) => setEmail(e.target.value)}
                    ></input>

                    <p className="label">Enter Mobile Number</p>
                    <input
                        type='number'
                        required={true}
                        className='login-num'
                        placeholder='Enter username'
                        onChange={(e) => setMobilenum(e.target.value)}
                    ></input>


                    <p className="label">Enter Password</p>
                    <input
                        type='password'
                        required={true}
                        className='login-pass'
                        placeholder='Enter Password'
                        onChange={(e) => setPass(e.target.value)}
                    ></input>

                    <button className="submit" onClick={Auth}>Submit</button>
                    <button onClick={Oauth}>google</button>
                </div>
            </div>
        </>
    )
}

export default Login