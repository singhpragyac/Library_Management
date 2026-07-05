import React, {useEffect, useState } from "react";
import toast from "react-hot-toast";
import axios from "axios";
import AdminMenu from "../../My_Components/AdminMenu.jsx";
import {Modal} from "antd";
import BookGenreForm from "../../My_Components/Form/BookGenreForm.jsx";

const CreateGenres = () => {
    const [genres, setGenres] = useState([]);
    const [name, setName] = useState("");
    const [visible, setVisible] = useState(false);
    const [selected, setSelected] = useState(null);
    const [updatedName, setUpdatedName] = useState("");

    // handlesubmit

    const handleSubmit =async (e) => {
        e.preventDefault();
        try {
            const {data} = await axios.post("/api/v1/genre/create-genre",{name});
            if(data?.success) {
                toast.success(`${name} is created`);    
                getAllGenre();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.log(error);
        }
    };

    // getall genre
    const getAllGenre =async () => {
        try {
            const {data} = await axios.get("/api/v1/genre/get-genre");
            // console.log("response:", data);
            if(data?.success) {
                setGenres(data?.Genres);
                // console.log(genres);
            }
        } catch (error) {
            console.log(error);
            toast.error("somthing went wrong in getting genre")
        }
    };
    useEffect(() => { getAllGenre() }, []);


    // updateee
    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const  { data } = await axios.put(`/api/v1/genre/update-genre/${selected._id}`, {name: updatedName});
   
            if(data.success) {
                toast.success(`${updatedName} is updated`);
                setSelected(null);
                setUpdatedName();
                setVisible(false);
                getAllGenre();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
        console.log(error);
        }
    };

    // delete
    const handleDelete = async (id) => {
        try {
            const {data} = await axios.delete(`/api/v1/genre/delete-genre/${id}`);
            if (data.success) {
                toast.success("genre deleted successfully");
                getAllGenre();
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.log(error);
        }
    };

    return (
        <div className="container">
            <div className="row">
                <div className="col-md-3">
                    <AdminMenu />
                </div>
                <div className="col-md-9">
                    <h3>Manage Genre</h3>
                    <BookGenreForm handleSubmit={handleSubmit} value={name} setValue={setName} />
                </div>
                <div className="w-75">
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {genres?.map((c) => (
                                <tr key={c._id}>
                                    <td>{c.name}</td>
                                    <td>
                                        <button className="btn btn-primary" onClick={() => {
                                            setVisible(true);
                                            setUpdatedName(c.name);
                                            setSelected(c)
                                        }}>Edit</button>
                                        <button className="btn btn-danger" onClick={() => {handleDelete(c._id)}}>Delete</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Modal
                    onCancel={() => setVisible(false)}
                    footer={null}
                    open={visible}
                    >
                    <BookGenreForm
                        value={updatedName}
                        setValue={setUpdatedName}
                        handleSubmit={handleUpdate}
                    />
                </Modal>
            </div>
        </div>
    )
}

export default CreateGenres;