import api from "./api";

export const loginUser=(credentials)=>{
    return api.post("login/",credentials);
};