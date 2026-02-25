import { useState } from "react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

export default function Register(){
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const nav = useNavigate();

  const register = async ()=>{
    try{
      await api.post("/auth/register",{ name,email,password });
      nav("/");
    }catch(e){
      alert("Register failed");
    }
  };

  return (
    <div style={{padding:40}}>
      <h2>Register</h2>
      <input placeholder="Name" onChange={e=>setName(e.target.value)} /><br/>
      <input placeholder="Email" onChange={e=>setEmail(e.target.value)} /><br/>
      <input placeholder="Password" type="password" onChange={e=>setPassword(e.target.value)} /><br/>
      <button onClick={register}>Register</button>
    </div>
  );
}