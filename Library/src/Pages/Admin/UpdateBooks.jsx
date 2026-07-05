import React, {useEffect, useState} from "react";
import { useNavigate, useParams } from "react-router-dom";
import AdminMenu from "../../My_Components/AdminMenu";
import toast from "react-hot-toast";
import axios from "axios";
import { Select } from "antd";
import { Option } from "antd/es/mentions";
const UpdateBooks = () => {
    const navigate = useNavigate();
    const params = useParams();

    const [title, setTitle] = useState("");
    const [isbn, setIsbn] = useState("");
    const [publicationyear, setPublicationYear] = useState("");
    const [price, setPrice] = useState("");
    const [genre, setGenre] = useState("");
    // const [photo, setPhoto] = useState("");
    const [quantity, setQuantity] = useState("");
    const [genres, setGenres] = useState([]);
    const [id, setId] = useState("");

    // get single book
    const getSingleBook = async () => {
        try {
            const {data} = await axios.get(`/api/v1/book/get-book/${params.slug}`);

            setId(data.book._id);
            setGenre(data.book.genre);
            setTitle(data.book.title);
            setIsbn(data.book.isbn);
            setPrice(data.book.price);
            setPublicationYear(data.book.publicationyear);
            setQuantity(data.book.quantity);
        } catch(error) {
            console.log(error);
        }
    };

    // get all genre
    const getAllGenre= async () => {
        try {
            const {data} = await axios.get(`/api/v1/genre/get-genre`);
            if(data?.success) {
                setGenres(data?.Genres);
            }
        } catch(error) {
            console.log(error);
            toast.error("somthing went wrong in getting genre");
        }
    };

    useEffect(() => {
        getSingleBook();
        getAllGenre();
    },[]);


    // update books
    const handleUpdate = async (e) => {
        e.preventDefault();
        try {
            const bookData = new FormData();
            bookData.append("title",title);
            bookData.append("isbn",isbn);
            bookData.append("publicationyear",publicationyear);
            bookData.append("price",price);
            bookData.append("quantity",quantity);
            bookData.append("genre",genre);

            const {data} = await axios.put(`/api/v1/book/update-book/${id}`, bookData);

            if(data?.success) {
                toast.success("book updated successfuly");
                navigate("/dashboard/admin/books");
            } else {
                toast.error(data?.message); 
            }
        } catch (error) {
            console.log(error);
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
                    <h1>update book</h1>
                    <form onSubmit={handleUpdate}>
                        <select className="form-control" value={genre} onChange={(e) => setGenre(e.target.value)}>
                            <option>Select Genre</option>
                            {genres?.map((c) => (
                                <option key={c._id} value={c._id}>
                                    {c.name}
                                </option>
                            ))}
                        </select>

                        <div className="mb-3">
                            <input type="text" value={title} placeholder="title" className="form-control" onChange={(e) => setTitle(e.target.value)} />
                        </div>

                        <div className="mb-3">
                            <input type="text" value={publicationyear} placeholder="publicationyear" className="form-control" onChange={(e) => setPublicationYear(e.target.value)} />
                        </div>

                        <div className="mb-3">
                            <input type="text" value={price} placeholder="price" className="form-control" onChange={(e) => setPrice(e.target.value)} />
                        </div>

                        <div className="mb-3">
                            <input type="text" value={isbn} placeholder="isbn" className="form-control" onChange={(e) => setIsbn(e.target.value)} />
                        </div>

                        <div className="mb-3">
                            <input type="text" value={quantity} placeholder="quantity" className="form-control" onChange={(e) => setQuantity(e.target.value)} />
                        </div>

                        <div className="mb-3">
                            <button className="btn btn-primary">
                            Update Book
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default UpdateBooks;