import { useEffect, useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Toaster } from "sonner";
import { api, errorMessage } from "./src/lib/api";
import { setAuthUser } from "./src/redux/authSlice";
import Home from "./src/components/ui/Home";
import Login from "./src/components/ui/Login";
import Signup from "./src/components/ui/Signup";
import "./App.css";
export default function App() {
  const dispatch=useDispatch();
  const user=useSelector(state=>state.auth.user);
  const [status,setStatus]=useState("loading");
  const [error,setError]=useState("");
  const [retry,setRetry]=useState(0);
  useEffect(()=>{
    let active=true;
    api.get("/user/me").then(({data})=>{if(active){dispatch(setAuthUser(data.user));setStatus("ready");}})
    .catch(err=>{if(active){if(err.response?.status===401){dispatch(setAuthUser(null));setStatus("ready");}else{setError(errorMessage(err));setStatus("error");}}});
    return ()=>{active=false;};
  },[dispatch,retry]);
  if(status==="loading") return <main className="center-state"><span className="spinner"/><h2>Loading your workspace…</h2></main>;
  if(status==="error") return <main className="center-state"><h2>Connection unavailable</h2><p>{error}</p><button className="primary" onClick={()=>{setStatus("loading");setRetry(n=>n+1);}}>Try again</button></main>;
  return <BrowserRouter><Routes>
    <Route path="/" element={user?<Home/>:<Navigate to="/login" replace/>}/>
    <Route path="/login" element={user?<Navigate to="/" replace/>:<Login/>}/>
    <Route path="/signup" element={user?<Navigate to="/" replace/>:<Signup/>}/>
    <Route path="*" element={<Navigate to="/" replace/>}/>
  </Routes><Toaster richColors position="top-right"/></BrowserRouter>;
}
