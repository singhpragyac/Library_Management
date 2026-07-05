import React from "react";
import { NavLink } from "react-router-dom";

const AdminMenu = () => {
    return (
        <>
        <div className="text-center">
            <div className="list-group dashboard-menu">
                <h4>Admin Panel</h4>
                <NavLink to="/dashboard/admin/create-genre" className="list-group-item list-group-item-action">Create Genres</NavLink>

                <NavLink to="/dashboard/admin/add-book" className="list-group-item list-group-item-action">Add Books</NavLink>

                <NavLink to="/dashboard/admin/books" className="list-group-item list-group-item-action">Books</NavLink>

                <NavLink to="/dashboard/admin/update-book" className="list-group-item list-group-item-action">Update Books</NavLink>
            </div>
        </div>
        </>
    )
}

export default AdminMenu;