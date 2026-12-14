import api from "./api"

//get all api
export const getEmployees=()=>{
    return api.get("employees/");
};

//get one employee by ID

export const getElement=(id)=>{
    return api.get(`employees/${id}/`);
};

//add a new employee
export const addEmployee=(employee)=>{
    return api.post("employees/",employee);
};

//update existing employees
export const updateEmployee=(id,employee)=>{
    return api.put(`employees/${id}/`,employee);
};

//delete an employee
export const deleteEmployee=(id)=>{
    return api.delete(`employees/${id}/`);
};