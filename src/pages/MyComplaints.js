import { useEffect, useState } from "react";
import api from "../api/api";

export default function MyComplaints(){
  const [data,setData] = useState([]);

  useEffect(()=>{
    api.get("/complaints").then(res=>setData(res.data));
  },[]);

  return (
    <div style={{padding:40}}>
      <h2>My Complaints</h2>
      {data.map(c=>(
        <div key={c._id} style={{border:"1px solid #ccc",margin:10,padding:10}}>
          <b>{c.title}</b><br/>
          {c.description}<br/>
          Status: {c.status}
        </div>
      ))}
    </div>
  );
}