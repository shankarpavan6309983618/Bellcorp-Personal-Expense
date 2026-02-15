
import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard(){
    const [transactions,setTransactions] = useState([]);
    const user = JSON.parse(localStorage.getItem("user"));

    useEffect(()=>{
        axios.get(`http://localhost:5000/api/transactions/${user.user._id}`)
        .then(res=>setTransactions(res.data))
    },[])

    return (
        <div>
            <h2>Dashboard</h2>
            <h3>Total: {transactions.reduce((a,b)=>a+b.amount,0)}</h3>
            {transactions.map(t=>(
                <div key={t._id}>
                    {t.title} - {t.amount}
                </div>
            ))}
        </div>
    )
}
