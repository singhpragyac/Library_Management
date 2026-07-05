import BookModel from "../models/BookModel.js";
import slugify from "slugify";


export const addBookController = async (req, res) => {
    try {
        const {title, isbn, publicationyear, genre, quantity, price} =  req.fields;
         console.log("Request Body:", req.fi); 
        switch(true) {
            case !title: 
            return res.status(500).send({error: "title is required"});

            case !isbn: 
            return res.status(500).send({error: "isbn is required"});

            case !publicationyear: 
            return res.status(500).send({error: "publicationyear is required"});

            case !genre: 
            return res.status(500).send({error: "genre is required"});

             case !quantity: 
            return res.status(500).send({error: "quantity is required"});

            case !price: 
            return res.status(500).send({error: "price is required"});
        }
        const newBook = new BookModel({
           ...req.fields,
            slug: slugify(title)
        });
        await newBook.save();
        res.status(201).send({
            success: true,
            message: "books added successfully",
            newBook,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "err inn added books",
            error,
        })
    }
};


// get all book 
export const getAllBooks = async (req, res) => {
    try {
        const books = await BookModel.find({});
        res.status(200).send({
            success: true,
            message: "all booka list",
            books,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "err in getting all books",
        });
    };
};


// update books
export const updateBookController = async (req,res) => {
    try {
        const {title, isbn, publicationyear, genre, quantity} = req.fields;
        // console.log("BODY =", req.body);
        // console.log("FIELDS =", req.fields);

        switch (true) {
            case !title:
                return res.status(500).send({error:"title is require"});

            case !isbn:
                return res.status(500).send({error:"isbn is require"});

            case !publicationyear:
                return res.status(500).send({error:"publicationyear is require"});

            case !genre:
                return res.status(500).send({error:"genre is require"});

            case !quantity:
                return res.status(500).send({error:"quantity is require"});
        }
        const books = await BookModel.findByIdAndUpdate(
            req.params.pid,
            {
                title,
                isbn,
                publicationyear,
                genre,
                quantity
            },
            { returnDocument: "after" }
        );
        // books.save();

        res.status(201).send({
            success:true,
            message:"book updated successfully",
            books,
        })
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "err in updating book",
            error,
        });
    }
};


// fetching single book
export const getSingleBookController = async (req, res) => {
    try {
        const book = await BookModel.findOne({slug: req.params.slug});
        // console.log(req.params.slug);
        res.status(200).send({
            success: true,
            message: "single book fatchedd",
            book,
        });
        console.log(book);
    } catch (error) {
        console.log(error);

        res.status(500).send({
            success: false,
            message: "err in fatching data",
            error,
        });
    }
};


// delete book
export const deleteBookController = async (req, res) => {
    try {
        const book = await BookModel.findByIdAndDelete(req.params.id);
        res.status(200).send({
            success: true,
            message: "book deleted successfully",
            book,
        });
    } catch(error) {
        console.log(error),
        
        res.status(500).send({
            success: false,
            message: "err in deleting book",
            error,
        });
    }
};