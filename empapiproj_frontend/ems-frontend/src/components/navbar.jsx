//navigation bar displayed on all pages after login
import { Link, useNavigate } from "react-router-dom"

function Navbar(){

    const navigate=useNavigate();

    const logout=()=>{
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("username");
        localStorage.removeItem("role");
        navigate("/");
    }
    return(
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                {/* Application Container */}
                <Link className="navbar-brand" to='/dashboard'>EMS</Link>
                <div className="navbar-nav">
                    <Link className="nav-link" to='/dashboard'>Dashboard</Link>
                    <Link className="nav-link" to='/department'>Department</Link>
                    <Link className="nav-link" to='/employee'>Employee</Link>
                    {/* <Link className="nav-link" to='/project'>Project</Link> */}
                    {/* <Link className="nav-link" to='/userdetails'>User Details</Link> */}
                    <button className="btn btn-danger btn-sm" onClick={logout}>Logout</button>

                </div>
            </div>
        </nav>
    );
}

export default Navbar