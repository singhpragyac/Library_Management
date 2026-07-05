import React, {useEffect, useState} from "react";
import { useNavigate, useParams} from "react-router-dom";
import toast from "react-hot-toast";
import axios from "axios";
import AdminMenu from "../../My_Components/AdminMenu.jsx";
import { Link } from "react-router-dom";
// import UpdateBooks from "./UpdateBooks.jsx";

// get all books
const Books = () => {
    const [books, setBooks] = useState([]);
    const navigate = useNavigate();
    const params = useParams();
    // const [id, setId] = useState("");
    const getAllBooks = async () => {
    try {
         const {data} = await axios.get("/api/v1/book/get-book");
        if(data?.success) {
            setBooks(data.books);
            // navigation("/dashboard/admin/update-book");
        }
    } catch (error) {
        toast.error("err in getting books");
    };
}
useEffect(() => {getAllBooks()}, []);



// delete book
const habdleDelete = async (id) => {
    // console.log("params",params);
    // console.log("id =", id);
    // console.log("params.id =", params.id);
    // console.log("params.slug =", params.slug);
    try {
          let answer = window.confirm("Are you sure you want to delete this book ?");
          if(!answer) return;
           console.log("id =", id);
            
          const {data} =await axios.delete(`/api/v1/book/delete-book/${id}`);

          if(data?.success) {
            toast.success("bok deleted successfuly");
            navigate("/dashboard/admin/books");
          } else {
            toast.error(data.error);
          }
    } catch (error) {
        console.log(error);
        toast.error("somthing went wrong on deleting book")
    }
};


    return (
        <div className="container">
            <div className="row">
                <div className="col-md-3">
                    <AdminMenu />
                </div>
                <div className="col-md-9">
                    <h1>All Books List</h1>
                    
                        <div className="d-flex flex-wrap">
                            {books?.map((c) =>(
                            <div className="card bg-primary-subtle  m-2" style={{width:"18rem"}} key={c._id}>
                                <div className="card-body">
                                    <h5 className="card-title">Title: {c.title}</h5>
                                    <h6 className="card-text">
                                        {/* <p>id: {c._id}</p> */}
                                        <p>Isbn: {c.isbn}</p>
                                        <p>Year: {c.publicationyear}</p>
                                        <p>Price: {c.price}</p>
                                        <p>Quantity: {c.quantity}</p>
                                    </h6>
                                </div>
                                <div className="d-flex">
                                    <div className="mb-3  ms-2">
                                        <button className="btn btn-primary" onClick={() => navigate(`/dashboard/admin/update-book/${c.slug}`)}>
                                        UPDATE BOOK
                                        </button>
                                    </div>
                                    
                                    <div className="mb-3 ms-3">
                                        <button
                                        type="button"
                                        className="btn btn-danger" onClick={() => habdleDelete(c._id)}>
                                        DELETE BOOK
                                        </button>
                                    </div>
                                </div>
                            </div>
                            ))}
                        </div>
                        {/* // <tr key={c._id}>
                        //     <td>{c.name}</td>
                        //     <td>
                        //         <button className="btn btn-primary" onClick={() => {
                        //             setVisible(true);
                        //             setUpdatedName(c.name);
                        //             setSelected(c)
                        //         }}>Edit</button>
                        //         <button className="btn btn-danger" onClick={() => {handleDelete(c._id)}}>Delete</button>
                        //     </td>
                        // </tr> */}
                    
                </div>
            </div>
        </div>
    )
};


export default Books;