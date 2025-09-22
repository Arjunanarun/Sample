import React from "react";
import {BrowserRouter as Router,Routes,Route} from "react-router-dom";
import Home from './Home';
import Login from "./Login";
import Nav from './components/Nav';
export default function app(){
  return(
    <>
    {/* <Nav/> */}
    {/* <Home/> */}
    <Login/>
    </>
  )
}
