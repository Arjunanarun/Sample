import React from "react";
import {BrowserRouter as Router,Routes,Route, BrowserRouter} from "react-router-dom";
import Home from './Home';
import Login from "./Login";
import Nav from './components/Nav';
import BasicRoutes from "./Routes/BasicRoutes";
import AuthRoutes from "./Routes/AuthRoutes";
import Register from "./components/Register";
import AdminRoutes from'./Routes/AdminRoutes';
import AdminDashboard from './components/AdminDashboard';
import {AuthProvider} from "./Context/AuthContext";

export default function app(){
  return(
    <>
    <Router>
    <Routes>
      <Route element={<BasicRoutes/>}>  {/* These Wrapper Routes may have Path */}
      <Route index element={<Home/>}></Route>
      </Route>
      <Route element={
        <AuthProvider>
          <AuthRoutes/>
        </AuthProvider>
      }>   
      <Route path="register" element={<Register/>}/>
      <Route path="login" element={<Login/>}/>
      </Route>

      <Route element={<AdminRoutes/>}>
      <Route path="admin" element={<AdminDashboard/>}/>
      </Route>
    </Routes>
    </Router>
    </>
  )
}
