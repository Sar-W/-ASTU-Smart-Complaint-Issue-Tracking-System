import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Login(){
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const nav = useNavigate();

  const login = async ()=>{
    try{
      const res = await api.post("/auth/login",{ email,password });
      localStorage.setItem("token", res.data.token);
      nav("/dashboard");
    }catch(e){
      alert("Login failed");
    }
  };

  return (
    <div style={{padding:40}}>
      <h2>Login</h2>
      <input placeholder="Email" onChange={e=>setEmail(e.target.value)} /><br/>
      <input placeholder="Password" type="password" onChange={e=>setPassword(e.target.value)} /><br/>
      <button onClick={login}>Login</button>
    </div>
  );
}