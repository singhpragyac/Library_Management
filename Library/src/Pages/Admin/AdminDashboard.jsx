import React from "react";
import AdminMenu from "../../My_Components/AdminMenu.jsx";
import { useAuth } from "../../Context/auth.jsx";
const AdminDashboard = () => {
    const [auth] = useAuth();
    return (
        <>
            <div className="container-fluid m-3 p-3 dashboard">
                <div className="row">
                    <div className="col-md-3">
                        <AdminMenu />
                    </div>
                    <div className="col-md-9">
                        <div className="card w-75 p-3">
                            <h6><b>Admin Name:</b> {auth?.user?.firstname}</h6>
                            <h6><b>Admin Email:</b> {auth?.user?.email}</h6>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AdminDashboard;