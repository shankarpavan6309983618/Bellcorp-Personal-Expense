
import { useState } from "react";
import axios from "axios";

export default function Register(){
    const [form,setForm] = useState({});

    const register = async () => {
        await axios.post("http://localhost:5000/api/auth/register", form);
        window.location="/";
    }

    return (
        <div>
            <h2>Register</h2>
            <input placeholder="Name" onChange={e=>setForm({...form,name:e.target.value})} />
            <input placeholder="Email" onChange={e=>setForm({...form,email:e.target.value})} />
            <input placeholder="Password" type="password" onChange={e=>setForm({...form,password:e.target.value})} />
            <button onClick={register}>Register</button>
        </div>
    )
}
