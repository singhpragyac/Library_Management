import React from "react";


const Register = () => {
    return (
    <>
    <div className="container-fluid">
        <h3>Register Here</h3>
        <form>
        <div className="mb-3">
            <label htmlFor="firstname" className="htmlForm-label">First Name*</label>
            <input type="text" className="htmlForm-control" id="firstname" aria-describedby="emailHelp" />
        </div>
        <div className="mb-3">
            <label htmlFor="lastname" className="htmlForm-label">Last Name*</label>
            <input type="text" className="htmlForm-control" id="lastname" />
        </div>
        <div className="mb-3">
            <label htmlFor="exampleInputEmail1" className="htmlForm-label">Email address*</label>
            <input type="email" className="htmlForm-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
        </div>
        <div className="mb-3">
            <label htmlFor="exampleInputPassword1" className="htmlForm-label">Password*</label>
            <input type="password" className="htmlForm-control" id="exampleInputPassword1" />
        </div>
        <button type="submit" className="btn btn-primary">Register</button>
        </form>
    </div>
    </>
    )
}

export default Register;



