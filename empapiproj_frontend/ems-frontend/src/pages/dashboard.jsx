import { useEffect,useState } from "react";
import api from "../services/api"

function Dashboard(){
    const[backendStatus,setBackendStatus]=useState("checking");

    useEffect(()=>{
        api.get('department/')
        .then(()=>{
            setBackendStatus("connected")
            console.log("backend connected")
        })
        .catch(error=>{
            setBackendStatus("connection failed");
            console.log("Stauts:",error.response?.status);
            console.log("Error details:",error.response?.data);
        });
    },[]);

    return(
        <div className="container mt-5">
            <h2>Employee Management System</h2>

            <p className="text-muted">
                Welcome to the EMS dashboard
                Manage your Departments Employees and projects from here. 
            </p>
            <div className="card mt-4">
                <div className="card-body">
                    <h5 className="card-title">
                        Backend connection
                    </h5>
                    <p className="card-text">
                        Status:{" "}
                        <strong>{backendStatus}</strong>
                    </p>
                </div>
            </div>
            <div className="row mt-4 g-3">
                <div className="col-md-4">
                    <div className="card h-100">
                        <div className="card-body">
                            <h5>Departments</h5>
                            <p>
                                manage department information and department records
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card h-100">
                        <div className="card-body">
                            <h5>Employees</h5>
                            <p>
                                Add,View,Edit and Manage Employee Records
                            </p>
                        </div>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="card h-100">
                        <div className="card-body">
                            <h5>Project</h5>
                            <p>
                                View and manage project information
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Dashboard;