import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";


const Register = () => {
    const [firstname, setFirstName] = useState();
    const [lastname, setlastName] = useState();
    const [email, setEmail] = useState();
    const [password, setPassword] = useState();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        console.log({firstname, lastname, email, password});

        try {
            const res = await axios.post("/api/v1/auth/register", {firstname, lastname, email, password});
            if (res && res.data.success) {
                toast.success(res.data && res.data.message);
                 navigate("/login");
            } else {
                toast.error(res.data.message);
            }
        } catch(error) {
            console.log(error);
            toast.error("somthing went wrong");
        }
    }
    return (
    <>
    <div className="container-fluid">
        <h3>Register Here</h3>
        <form onSubmit={handleSubmit}>
        <div className="mb-3">
            <label htmlFor="firstname" className="htmlForm-label">First Name*</label>
            <input type="text" value={firstname} onChange={(e) => setFirstName(e.target.value)} className="htmlForm-control" id="firstname" aria-describedby="emailHelp" />
        </div>
        <div className="mb-3">
            <label htmlFor="lastname" className="htmlForm-label">Last Name*</label>
            <input type="text" value={lastname} onChange={(e) => setlastName(e.target.value)} className="htmlForm-control" id="lastname" />
        </div>
        <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="htmlForm-label">Email address*</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="htmlForm-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
        </div>
        <div className="mb-3">
            <label htmlFor="exampleInputPassword1" className="htmlForm-label">Password*</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="htmlForm-control" id="exampleInputPassword1" />
        </div>
        <button type="submit" className="btn btn-primary">Register</button>
        </form>
    </div>
    </>
    )
}

export default Register;



