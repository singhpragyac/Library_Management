import JWT from "jsonwebtoken";
import userModel from "../models/UserModel.js";

export const requireSignIn = async (req, res, next) => {
    try {
        const decode =JWT.verify(
            req.headers.authorization,
            process.env.JWT_SECRET
        );
        req.user = decode;
        next();

    } catch(error) {
        console.log(error);
        return res.status(401).send({
            success: false,
            message: "Invalid or expired token",
        });
    }
};



// for admin 
export const isAdmin = async (req, res, next) => {
    try {
        console.log("user:", req.user);
        console.log("token:", req.headers.authorization);
        const user = await userModel.findById(req.user?._id);
        if(user?.role !== 1) {
            return res.status(400).send({
                success: false,
                Message: "UnAuthorized Access",
            });
        } else {
            next();
        }
    } catch(error) {
        console.log(error);
        res.status(401).send({
            success: false,
            Message: "Error in Admin middleware",
        });
    }
};