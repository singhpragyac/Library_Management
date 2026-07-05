import React,{ useState } from "react";
import axios from "axios";
import { useNavigate, Link, useLocation } from "react-router-dom";
import { useAuth } from "../../Context/auth.jsx";
import toast from "react-hot-toast";


const Login = () => {
    const [auth, setAuth] = useAuth();
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();

    const navigate = useNavigate();
    const location = useLocation();

    const handleSubmit =async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post("/api/v1/auth/login", {email, password});
            if(res && res.data.success) {
                toast.success(res.data && res.data.message);
                setAuth({
                    ...auth,
                    user: res.data.user,
                    token: res.data.token,
                });
                localStorage.setItem("auth",JSON.stringify(res.data));
                localStorage.setItem("token", res.data.token);
                navigate(location.state || "/");
            } else {
                toast.success(res.data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error("somthing went wrong");
        }
    } 
    return (
    <>
    <div className="container-fluid">
        <h3>Login Here</h3>
        <form onSubmit={handleSubmit}>
        <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="htmlForm-label">Email address*</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="htmlForm-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
        </div>
        <div className="mb-3">
            <label htmlFor="exampleInputPassword1" className="htmlForm-label">Password*</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="htmlForm-control" id="exampleInputPassword1" />
        </div>
        <button type="submit" className="btn btn-primary">Login</button>
        </form>
    </div>
    </>
    )
}

export default Login;



