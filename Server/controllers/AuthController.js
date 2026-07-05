import { comparePassword, hashPassword } from "../helper/AuthHelper.js";
import UserModel from "../models/UserModel.js";
import JWT from "jsonwebtoken";

// logic


// register

export const registerController = async (req, res) => {
    try {
        // console.log("fdhddhk,ede");
        const {firstname, lastname, email, password} = req.body;
        if(!firstname  || !lastname || !email || !password ) {
            return res.status(422).json({error: "All fields are required"});
        }
        const userexist = await UserModel.findOne({email});
        if(userexist) {
            return res.status(422).json({error: "Email already Exist"});
        }
        const hashedPassword = await hashPassword(password)
        const user = new UserModel({
            firstname,
            lastname,
            email,
            password:hashedPassword,
        });
        const saveuser = await user.save();
        res.status(201).json({
            success: true,
            message: "user registered successfully",
            user: saveuser,
        });
    }
    catch(err) {
        console.log(err);
        res.status(500).json({
            success: false,
            message: "Internal Server Error",
            err,
        })
    }
};

// loginnn

export const loginController = async (req, res) => {
    try {
        const {email, password} = req.body;
        if(!email || !password) {
            return res.status(404).json({
                success: false,
                message: "Invalid email or Password"
            });
        }
        const user = await UserModel.findOne({email});
        if(!user) {
            return res.status(404).send({
                success: false, 
                message: "email is not register"
            });
        }

        const match = await comparePassword(password,user.password);
        if(!match) {
            return res.status(200).json({
                success:false,
                message: "Invalid Password"
            });
        }
        // token
        const token = await JWT.sign({_id: user._id},
            process.env.JWT_SECRET, {
                expiresIn: "7d",
            }
        );
        console.log(token);

        res.status(200).send({
            success: true,
            message: "Login successfully",
            user,
            token,
        });

    } catch(error) {
        console.log(error);
        res.status(500).send({
            success: false,
            message: "Error in login",
            error,
        });
    }
};