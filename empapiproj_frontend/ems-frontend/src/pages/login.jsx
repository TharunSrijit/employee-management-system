import {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import { loginUser } from '../services/authService';

function Login(){
    const[username,setUsername]=useState("");
    const[password,setPassword]=useState("");
    const[error,setError]=useState();
    const[loading,setLoading]=useState(false);
    const navigate=useNavigate();

    const handleLogin=async(event)=>{
        event.preventDefault();
        setError("");

        if(!username.trim() || !password){
            setError("Please Enter useername or password");
            return;
        }
        setLoading(true);
        try{
            const response=await loginUser({
                username:username.trim(),
                password:password
            });
            const data=response.data;

            //store tokens for subsequent api requests
            localStorage.setItem("access",data.access);
            localStorage.setItem("refresh",data.refresh);

            //store usename for diaplay
            localStorage.setItem("username",data.username);

            //Navigate after success
            navigate("/dashboard",{replace:true});
        }catch(err){
            if(err.response?.status===401){
                setError("Invalid username or password")
            }else if(err.response?.status===400){
                setError("please check the entered details");
            }else{
                setError("Unable to connect to the server..... please try again");
            }
        }finally{
            setLoading(false);
        }
    };
    return(
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-5 col-lg-4">
                    <div className="card shadow">
                        <div className="card-body p-4">
                            <h2 className="text-center mb-4">
                                EMS Login
                            </h2>
                            <form action="" onSubmit={handleLogin}>
                                <div className="mb-3">
                                    <label htmlFor="" className="form-label">Username</label>
                                    <input type="text" name="" id="" className='form-control' value={username}
                                    onChange={(event)=>
                                        setUsername(event.target.value)
                                    } autoComplete='username' required/>
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="" className='form-label'>Password</label>
                                    <input type="password" className='form-control'
                                    value={password}
                                    onChange={(event)=>
                                        setPassword(event.target.value)
                                    } autoComplete='current-password' required />
                                </div>
                                {error &&(
                                    <div className="alert alert-danger">{error}</div>
                                )}
                                <button type='submit' className="btn btn-primary w-100" disabled={loading}>
                                    {loading?"logging in . . ." : "Login"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Login