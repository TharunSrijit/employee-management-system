// //import axios library
// import axios from 'axios';

// //create an axios instance
// //all requests made using this object will automaticallu start with the baseURL. 

// const api=axios.create({
//     //django REST api url
//     baseURL:'http://127.0.0.1:8000/api'
// });

// //export the axios instance
// export default api;

import axios from "axios";

const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api/"
});

// runs before every request: attach the JWT access token if one is stored
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("access");
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;