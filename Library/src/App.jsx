import React from "react";
import Header from "./My_Components/Header";
import Footer from "./My_Components/Footer";
import Home from "./Pages/Home";
import Journals from "./Pages/Journals.jsx";
import Books from "./Pages/Books.jsx"
import Cart from "./Pages/Cart.jsx";
import Register from "./Pages/Auth/Register.jsx";
import Login from "./Pages/Auth/Login.jsx";
import { Route, Routes } from "react-router-dom";

function App() {
  return (
   <>
    <Header title="Library Management" />
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/journals" element={<Journals/>} />
      <Route path="/books" element={<Books/>} />
      <Route path="/register" element={<Register/>} />
      <Route path="/login" element={<Login/>} />
      <Route path="cart" element={<Cart/>} />
    </Routes>

    <Footer />
   </>
  )
}

export default App