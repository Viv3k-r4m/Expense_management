import { useState } from "react";

const Forgot=()=>{
    const [email,setMail]=useState("");
    const [msg, setMsg] = useState("");

    const sendPass = (e) => {
        e.preventDefault();
        fetch("http://localhost:5000/forgot-password", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email })
        })
        .then(res => res.json())
        .then(data => {
            setMsg(data.message || "Password reset link sent to your email");
        })
        .catch(err => {
            console.log(err);
            setMsg("Failed to send reset link");
        });
    };
    
    return(
        <form onSubmit={sendPass}>
        <label>Email</label><br/>
        <input type="email" onChange={(e)=>setMail(e.target.value)}></input><br/>
        <h5>{msg}</h5>
        <input type="submit" value="Send password" onSubmit={()=>sendPass()}></input>
        </form>
    )
}
export default Forgot;