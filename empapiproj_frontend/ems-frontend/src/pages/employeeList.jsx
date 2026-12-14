import { useState,useEffect, useCallback } from "react";
import { deleteEmployee, getEmployees } from "../services/employeeService";
import EmployeeForm from "./employeeForm";

function EmployeeList(){
    const[employees,setEmployees]=useState([]);
    const[loading,setLoading]=useState(true);
    const[error,setError]=useState("");
    const[employeeToEdit,setEmployeeToEdit]=useState(null)

    const loadEmployees = useCallback(async()=>{
        try{
            setLoading(true);
            setError("");

            const response=await getEmployees();
            setEmployees(response.data)
        }catch(err){
            console.error("Error fetching employees: ",err)
            setError("Unable to load employees.plese try again.")
        }finally{
            setLoading(false);
        }
    },[]);

    useEffect(()=>{
        // eslint-disable-next-line react-hooks/set-state-in-effect
        loadEmployees();
    },[loadEmployees]);

    const handleDelete=async(id)=>{
        const confirmDelete=window.confirm(
            "are you sure you want to delete this employee"
        );
        if (!confirmDelete){
            return;
        }
        try{
            await deleteEmployee(id);
            alert("Employee Deleted Successfully!!!!");
            await loadEmployees();
        }catch(err){
            console.error("Error Deleting Employee: ",err)
            alert("Unable to delete Employee");
        }
    };

    return(
        <div className="container mt-4">
            <EmployeeForm loadEmployees={loadEmployees} 
            employeeToEdit={employeeToEdit} onCancelEdit={()=>setEmployeeToEdit(null)} />
            <h2 className="mb-3">
                Employee List
            </h2>
            {loading &&(
                <div className="alert alert-info">
                    loading employees . . . . . . . . . . 
                </div>
            )}

            {error &&(
                <div className="alert alert-danger">
                    {error}
                </div>
            )}

            {!loading && !error&&(
                <div className="table-responsive">
                    <table className="table table-bordered table-striped">
                        <thead className="atble-dark">
                            <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Designation</th>
                                <th>Date of Joining</th>
                                <th>Contact</th>
                                <th>Department</th>
                                <th>Projects</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {employees.length===0?(
                                <tr>
                                    <td colSpan="9" className="text-center">Employees Note Found</td>
                                </tr>
                            ):(
                                employees.map((employee)=>(
                                    <tr key={employee.EmployeeId}>
                                        <td>{employee.EmployeeId}</td>
                                        <td>{employee.EmployeeName}</td>
                                        <td>{employee.Designation}</td>
                                        <td>{employee.DateOfJoining}</td>
                                        <td>{employee.Contacts}</td>
                                        <td>
                                            {employee.Department?.DepartmentName
                                            || "not assigned"}
                                        </td>
                                        <td>
                                            {employee.project_details?.join(",")
                                            || "no projects"}
                                        </td>
                                        <td>
                                            {employee.IsActive?"Active":"Inactive"}
                                        </td>
                                        <td>
                                            <button type="button" className="btn btn-warning btn-sm me-2" onClick={()=>setEmployeeToEdit(employee)}>Edit</button>
                                            <button type="button" className="btn btn-danger btn-sm" onClick={()=>handleDelete(employee.EmployeeId)}>Delete</button>
                                        </td>
                                    
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            )}

        </div>
    )
}

export default EmployeeList