import { useNavigate } from "react-router-dom";

export default function Dashboard(){
  const nav = useNavigate();

  return (
    <div style={{padding:40}}>
      <h2>Dashboard</h2>
      <button onClick={()=>nav("/new")}>New Complaint</button>
      <button onClick={()=>nav("/my")}>My Complaints</button>
      <button onClick={()=>{
        localStorage.removeItem("token");
        nav("/");
      }}>Logout</button>
    </div>
  );
}