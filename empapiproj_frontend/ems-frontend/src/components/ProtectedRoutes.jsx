//this component checks wheter an access token exists before displaying a protected page. 
// 1. if a user is not logged in, opening dashboard, employees or any other application page redirects them to the login page. 

//2. if a user logs in successfully they can access the application pages
//3. when the user clicks logout, we clear the saved tokens and redirect to login

import { Navigate,Outlet } from "react-router-dom";

function ProtectedRoute(){
    const accessToken=localStorage.getItem("access");

    if(!accessToken){
        return <Navigate to='/' replace/>
    }
    return <Outlet/>;
}
export default ProtectedRoute;

//localStorage.getItem("access") checks for the saved access token
//if no token exists, <Navigate to="/ replace/> redirects the user to Login"
//<Outlet/> displays the requested page if a token exists