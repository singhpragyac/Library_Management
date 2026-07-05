import React from "react";
import Header from "./My_Components/Header";
import Footer from "./My_Components/Footer";
import Home from "./Pages/Home";
import Journals from "./Pages/Journals.jsx";
import Cart from "./Pages/Cart.jsx";
import Register from "./Pages/Auth/Register.jsx";
import Login from "./Pages/Auth/Login.jsx";
import { Route, Routes } from "react-router-dom";

// admin dashboard
import AdminRoute from "./My_Components/Routes/AdminRoute.jsx";
import AdminDashboard from "./Pages/Admin/AdminDashboard.jsx";
import AddBooks from "./Pages/Admin/AddBooks.jsx";
import Books from "./Pages/Admin/Books.jsx";
import CreateGenres from "./Pages/Admin/CreateGenres.jsx";
import UpdateBooks from "./Pages/Admin/UpdateBooks.jsx";

// user dashboard
import UserDashboard from "./Pages/User/UserDashboard.jsx";
import Profile from "./Pages/User/Profile.jsx";
import UserRoute from "./My_Components/Routes/UserRoute.jsx";
import Orders from "./Pages/User/Orders.jsx";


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

      <Route path="/dashboard" element={<AdminRoute />}>
        <Route path="admin" element={<AdminDashboard/>} />
        <Route path="admin/add-book" element={<AddBooks />} />
        <Route path="admin/books" element={<Books />} />
        <Route path="admin/create-genre" element={<CreateGenres />} />
        <Route path="admin/update-book/:slug" element={<UpdateBooks />} />
      </Route>

      <Route path="/dashboard" element={<UserRoute />} >
        <Route path="user" element={<UserDashboard />} />
        <Route path="order" element={<Orders />} />
        <Route path="profile" element={<Profile />} />
     </Route>
    </Routes>

    <Footer />
   </>
  )
}

export default App