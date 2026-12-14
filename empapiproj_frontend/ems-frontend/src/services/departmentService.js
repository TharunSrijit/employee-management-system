//import our reusale// import reusable acios instance

import api from "./api";

// Get all departments

export const getDepartments=()=>{
    return api.get("department/")
};

//create a new department
export const addDepartment=(department)=>{
    return api.post(
        "department/",department
    );
};

//delete department
export const deleteDepartment=(id)=>{
    return api.delete(`department/${id}/`);
}

//edit department
export const updateDepartment=(id,department)=>{
    return api.patch(`department/${id}/`,department);
}