import React, { useEffect, useState, } from "react";
import AdminMenu from "../../My_Components/AdminMenu.jsx";
import toast from "react-hot-toast";
import axios from "axios";
import { Select } from "antd";
import { useNavigate } from "react-router-dom";
const { Option } = Select;

const AddBooks = () => {
    const navigate = useNavigate();
    const [genres, setGenres] = useState([]);
    const [title, setTitle] = useState("");
    const [isbn, setIsbn] = useState("");
    const [publicationyear, setPublicationYear] = useState("");
    const [price, setPrice] = useState("");
    const [genre, setGenre] = useState("");
    // const [photo, setPhoto] = useState("");
    const [quantity, setQuantity] = useState("");


    const getAllGenre =async (e) => {
        try {
            const {data} = await axios.get("/api/v1/genre/get-genre");
            console.log("API response:", data);
            if(data?.success) {
                setGenres(data.Genres);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            console.log(error);
            toast.error("somthing went wrong in getting genres");
        }
    };
    useEffect(() => {
        getAllGenre();
    }, []);

    const handleCreate = async (e) => {
        e.preventDefault();
        try {
            const auth = JSON.parse(localStorage.getItem("auth"));
            const token = auth?.token;
            const bookData = new FormData();
            bookData.append("title", title);
            bookData.append("isbn", isbn);
            bookData.append("publicationyear", publicationyear);
            bookData.append("price", price);
            bookData.append("genre", genre);
            bookData.append("quantity", quantity);
            console.log("Sending to backend:", bookData);
            const { data } = await axios.post("/api/v1/book/add-book", bookData);
            if (data?.success) {
                toast.success("book is created successfully");
                navigate("/dashboard/admin/books");
            } else {
                toast.error(error);
            }
        } catch (error) {
            toast.error("somthing went wrong");
        }
    };



    return (
        <div className="container-fluid">
            <div className="row">
                <div className="col-md-3">
                    <AdminMenu />
                </div>
                <div className="col-md-9">
                    <h2>Create Product</h2>
                    <div className="m-1 w-75">
                        <Select placeholder="select a genre" size="large" showSearch className="form-select mb-3" onChange={(value) => {setGenre(value)}}>
                            {genres?.map((c) => (
                                <Option key={c._id} value={c._id}>
                                    {c.name}
                                </Option>
                            ))}
                        </Select>
                        <div className="mt-3">
                            <input type="text" placeholder="write title" className="form-control"  value={title} onChange={(a) => setTitle(a.target.value)} />
                        </div>
                        <div className="mt-3">
                            <input type="number" placeholder="write ISBN" className="form-control" value={isbn} onChange={(a) => setIsbn(a.target.value)} />
                        </div>
                        <div className="mt-3">
                            <input type="number" placeholder="write publication yaer" className="form-control" value={publicationyear} onChange={(a) => setPublicationYear(a.target.value)} />
                        </div>
                        <div className="mt-3">
                            <input type="number" placeholder="write price" className="form-control" value={price} onChange={(a) => setPrice(a.target.value)} />
                        </div>
                        <div className="mt-3">
                            <input type="text" placeholder="write quantity" className="form-control" value={quantity} onChange={(a) => setQuantity(a.target.value)} />
                        </div>
                        <div className="mt-3">
                            <button type="button" className="btn btn-primary"onClick={handleCreate}>
                                CREATE BOOK
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );

};

export default AddBooks;