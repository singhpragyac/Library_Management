import express from "express";
import { requireSignIn, isAdmin } from "../middlewares/AuthMiddleware.js";
import { createGenreController, getAllGenreController, updateGenreController, deleteGenreController} from "../controllers/GenreController.js";

const router = express.Router();
router.post("/create-genre",requireSignIn, isAdmin, createGenreController);

// getallcategory
router.get("/get-genre", getAllGenreController);

// update category
router.put("/update-genre/:id", requireSignIn, isAdmin, updateGenreController);

// delete category
router.delete("/delete-genre/:id", requireSignIn, isAdmin, deleteGenreController);

export default router;