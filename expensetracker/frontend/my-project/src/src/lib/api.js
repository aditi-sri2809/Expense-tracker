import axios from "axios";
export const api=axios.create({baseURL:"/api/v1",withCredentials:true,timeout:15000});
export const errorMessage=(error)=>error.response?.data?.message || (error.code==="ECONNABORTED"?"Request timed out. Try again.":"Unable to connect. Please try again.");
