import React from "react";
import {BrowserRouter as Router,Routes,Route, BrowserRouter} from "react-router-dom";
import Home from './Home';
import Login from "./Login";
import Nav from './components/Nav';
import BasicRoutes from "./Routes/BasicRoutes";
import AuthRoutes from "./Routes/AuthRoutes";
export default function app(){
  return(
    <>
    <Router>
    <Routes>
      <Route element={<BasicRoutes/>}>  {/* These Wrapper Routes may have Path */}
      <Route index element={<Home/>}></Route>
      </Route>
      <Route element={<AuthRoutes/>}>   
     
      <Route path="login" element={<Login/>}></Route>
      </Route>
    </Routes>
    </Router>
    </>
  )
}
