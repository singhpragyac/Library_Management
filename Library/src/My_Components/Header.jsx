import React from "react";
import { useState } from "react";
import { useAuth } from "../Context/auth.jsx";
import {NavLink } from "react-router-dom";
import toast from "react-hot-toast";  
const Header = (props) => {

  const [auth, setAuth] = useAuth();
  const handleLogout = () => {
    console.log("AUTH:", auth);
    setAuth({
      ...auth,
      user: null,
      token: "",
    });
    localStorage.removeItem("auth");
    toast.success("Logout successfully");
  };


    const headerstyle = {
      background: "#212240",
      padding: "10px"
    }
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-light">
        <div className="container-fluid" style={headerstyle}>
          <NavLink to="/" style={{textDecoration: 'none',color: "white"}}>{props.title}</NavLink>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink to="/journals" className="nav-link ms-3">Journals</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/books" className="nav-link">Books</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/cart" className="nav-link">Cart</NavLink>
              </li>
              
            </ul>

            {!auth?.user ? (
        <>
        <li className="nav-item me-3" style={{listStyle: "none"}}>
          <NavLink to="/register" className="nav-link" style={{ color: "white" }}>Register</NavLink>
        </li>
        <li className="nav-item me-3" style={{listStyle: "none"}}>
          <NavLink to="/login" className="nav-link" style={{ color: "white" }}>Login</NavLink>
        </li>
        </>
        ) : (
          <>
          <li className="nav-item dropdown" style={{listStyle: "none"}}>
            <NavLink className="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" style={{border: "none",color: "white"}}>
              {auth?.user?.firstname}
            </NavLink>
            <ul className="dropdown-menu">
              <li>
                <NavLink to={`/dashboard/${auth?.user?.role === 1 ? "admin" : "user"}`} className="dropdown-item">
                Dashboard
                </NavLink>
              </li>
              <li>
                <NavLink onClick={handleLogout} to="/login" className="dropdown-item">
                Logout
                </NavLink>
              </li>
            </ul>
          </li>
          </>
        )}
            <form className="d-flex">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
             <button className="btn btn-sm btn-outline-secondary" type="button">Search</button>
            </form>
          </div>
        </div>
      </nav>
    </>
  );
};


export default Header;
