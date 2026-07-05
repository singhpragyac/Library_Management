import express from "express";
import {registerController, loginController} from "../controllers/AuthController.js";
import { requireSignIn, isAdmin } from "../middlewares/AuthMiddleware.js";

const router = express.Router();

router.post("/register", registerController);

router.post("/login",loginController);

router.get("/admin-auth", requireSignIn, isAdmin, (req, res) => {
    res.status(200).send({ok: true});
});

router.get("/user-auth", requireSignIn, (req, res) => {
    res.status(200).send({ok: true});
});

export default router;