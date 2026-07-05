import GenreModel from "../models/GenreModel.js";
import slugify from "slugify";

export const createGenreController =async (req, res) => {
    try {
        const {name} = req.body;
        if(!name) {
            return res.status(401).send({message:"name is require"});
        }
        const existingGenre=await GenreModel.findOne({name});
        if(existingGenre) {
            return res.status(200).send({
                success:  false,
                message: "genre alreday exist"
            });
        }
        const Genres = await new GenreModel({
            name,
            slug:slugify(name),
        }).save();
        res.status(201).send({
            success: true,
            message: "new genre created",
            Genres,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "err in genre",
            error,
        });
    }
};


// getall genre

export const getAllGenreController = async (req, res) => {
    try {
        const Genres = await GenreModel.find({});
        res.status(200).send({
            success: true,
            message: "all genre list",
            Genres,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "err in getting all genre",
        });
    }
};


// update genre

export const updateGenreController = async (req, res) => {
    try {
        const {name} = req.body;
        const {id} = req.params;
        await GenreModel.findByIdAndUpdate(id, {name, slug: slugify(name)}, {new: true});
        res.status(200).send({
            success: true,
            message: "genre updated successfully",
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "somthing went wrong while updating genre",
            error,
        });
    }
};


// delete Genre

export const deleteGenreController = async (req, res) => {
    try {
        const {id} = req.params;
        const deletedGenres = await GenreModel.findOneAndDelete(id);
        res.status(200).send({
            success: true,
            message: "Genre deleted successfully",
            deletedGenres,
        });
    } catch (error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "somthing went wrong while deleting Genre",
        });
    }
};