import { useState } from "react";
import { Link } from "react-router-dom";

const Login = () => {
    const [email, setMail] = useState("");
    const [pass, setPass] = useState("");
    const [msg, setMsg] = useState("");

    const checkDetails = (e) => {
        e.preventDefault();
        fetch("http://localhost:5000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ email, pass })
        })
        .then(res => res.json())
        .then(data => {
            if (data.success) {
                setMsg("Login successful");
                //check admin/user
            } else {
                setMsg("Invalid credentials");
            }
        })
        .catch(err => {
            console.log(err);
            setMsg("Login failed");
        });
    };

    return (
        <form onSubmit={checkDetails}>
            <label>Email</label><br />
            <input type="email" onChange={(e) => setMail(e.target.value)}></input><br />
            <label>Password</label><br />
            <input type="password" onChange={(e) => setPass(e.target.value)}></input><br />
            <h5>{msg}</h5>
            <input type="submit" value="Login"></input>
            <h5>Don't have an account? <Link to="/signup">Signup</Link></h5>
            <Link to="/forgot">Forgot password?</Link>
        </form>
    )
}
export default Login;