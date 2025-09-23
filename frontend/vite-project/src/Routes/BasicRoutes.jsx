import NavBar from '../components/Nav';
import { Outlet } from 'react-router-dom';

export default function BasicRoutes(){
    return(
        <>
        <NavBar/>
        <Outlet/>
        </>
    )
}