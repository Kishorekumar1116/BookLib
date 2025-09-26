import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup({ setUser }) {
  const [form, setForm] = useState({ email: "", password: "" });
  const[message,setmessage]=useState("")
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async(e) => {

    e.preventDefault();
    try {
    let res= await axios.post("http://localhost:8081/users",{
      email:form.email,
      password:form.password,
      isAdmin: 0
    })
    setmessage(res.data.message) 
    // Mock signup
    navigate("/");
         
    } catch (error) {
      console.log(error)
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Signup</h2>
      <input className="form-control" name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      <input className="form-control" name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" />
      <button className="btn btn-success mt-3" type="submit" >Signup</button>
    </form>
  );
}
