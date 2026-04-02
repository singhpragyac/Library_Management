import React from "react";
import {NavLink } from "react-router-dom";
const Header = (props) => {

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
                <NavLink to="/register" className="nav-link">Register</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/login" className="nav-link">Login</NavLink>
              </li>
              <li className="nav-item">
                <NavLink to="/cart" className="nav-link">Cart</NavLink>
              </li>
            </ul>
            <form className="d-flex">
              <input
                className="form-control me-2"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
             <button class="btn btn-sm btn-outline-secondary" type="button">Search</button>
            </form>
          </div>
        </div>
      </nav>
    </>
  );
};


export default Header;
