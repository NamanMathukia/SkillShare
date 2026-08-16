const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

async function registerUser(req, res) {
    const [name, email, password, role, bio] = [req.body.name, req.body.email, req.body.password, req.body.role, req.body.bio];
    
    const isUserExist = await userModel.findOne({ email });

    if(isUserExist) {
        return res.status(400).json({ message : "User already exists" });
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        name,
        email,
        password : hash,
        role,
        bio
    });

    const token = jwt.sign({ 
        id : user._id,
        role : user.role
    }, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(201).json({
        message : "User registered successfully",
        user : {
            id : user._id,
            name : user.name,
            email : user.email,
            role : user.role,
            bio : user.bio
        }
    });
}

async function loginUser(req, res) {
    const [email, password] = [req.body.email, req.body.password];

    const user = await userModel.findOne({ email });

    if(!user) {
        return res.status(404).json({ message : "User not found" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if(!isMatch) {
        return res.status(401).json({ message : "Invalid credentials" });
    }

    const token = jwt.sign({ 
        id : user._id,
        role : user.role
    }, process.env.JWT_SECRET);

    res.cookie("token", token);

    res.status(200).json({
        message : "User logged in successfully",
        user : {
            id : user._id,
            name : user.name,
            email : user.email,
            role : user.role,
            bio : user.bio
        }
    });
}

async function logoutUser(req, res) {
    res.clearCookie("token");
    res.status(200).json({ message : "User logged out successfully" });
}

async function getMe(req, res) {
    const user = await userModel.findById(req.user.id);
    res.status(200).json({ user });
}

module.exports = {
    register : registerUser,
    login : loginUser,
    logout : logoutUser,
    getMe : getMe
};