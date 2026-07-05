import express from "express";
import { requireSignIn, isAdmin } from "../middlewares/AuthMiddleware.js";
import { addBookController, getAllBooks,updateBookController,getSingleBookController,deleteBookController} from "../controllers/BookController.js";
const router = express.Router();

import formidable  from  "express-formidable";

router.post("/add-book", requireSignIn, isAdmin , formidable(), addBookController);

router.get("/get-book", getAllBooks);

router.put("/update-book/:pid", requireSignIn, isAdmin , formidable(), updateBookController);

router.get("/get-book/:slug", getSingleBookController);


router.delete("/delete-book/:id", deleteBookController);
export default router;