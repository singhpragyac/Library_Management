import mongoose, { Schema } from "mongoose";

const BookSchema = new mongoose.Schema({
    title:{
        type: String,
        required: true,
    },
    isbn: {
        type: String,
        required: true,
    },
    publicationyear:{
        type: Number,
        required: true,
    },
    price: {
        type: Number,
        required: true,
    },
    genre:{
        type: mongoose.ObjectId,
        ref: "Genre",
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
    },
    slug: {
        type: String,
        required: true,
    },

},
{ timestamps: true }
);
export default mongoose.model("Books", BookSchema);