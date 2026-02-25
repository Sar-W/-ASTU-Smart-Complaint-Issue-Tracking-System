import { useState } from "react";
import api from "../api/api";

export default function NewComplaint(){
  const [title,setTitle] = useState("");
  const [description,setDescription] = useState("");
  const [category,setCategory] = useState("");

  const submit = async ()=>{
    const form = new FormData();
    form.append("title",title);
    form.append("description",description);
    form.append("category",category);

    await api.post("/complaints", form);
    alert("Complaint submitted");
  };

  return (
    <div style={{padding:40}}>
      <h2>New Complaint</h2>
      <input placeholder="Title" onChange={e=>setTitle(e.target.value)} /><br/>
      <textarea placeholder="Description" onChange={e=>setDescription(e.target.value)} /><br/>
      <input placeholder="Category" onChange={e=>setCategory(e.target.value)} /><br/>
      <button onClick={submit}>Submit</button>
    </div>
  );
}