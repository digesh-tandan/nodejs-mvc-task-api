const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const fs = require("fs");
const path = require("path");
const transporter = require("../config/mail");

exports.register = async (req, res) => {
    const {name, email, password, role } = req.body;
    try{
        const hashedPassword =
            await bcrypt.hash(password, 10);
        User.createUser(
            {
                name,
                email,
                password: hashedPassword,
                role
            },
            (err, result) => {
                if(err){
                    console.log(err);
                    return res.status(500).json({
                        success: false,
                        message:
                        "Internal Server Error"
                    });
                }
                // Email Sending
                transporter.sendMail(
                    {
                        from: process.env.EMAIL_USER,
                        to: email,
                        subject:"Registration Successful",
                        html: `

                            <h2>Welcome ${name}</h2>

                            <p>Your registration was successful.</p>

                            <p>Role: ${role}</p>

                            <p>Thank you for joining.</p>
                        `
                    },

                    (mailErr, info) => {
                        if(mailErr){
                            console.log("Email Error:",mailErr);
                        }else{
                            console.log("Email Sent:",info.response);
                        }
                    }
                );
                res.status(201).json({
                    success: true,
                    message:
                    "User Registered Successfully"
                });
            }
        );
    }catch(err){
        console.log(err);
        return res.status(500).json({
            success: false,
            message:
            "Internal Server Error"
        });
    }
};
exports.profile = (req,res) => {

    res.json({
        user: req.user
    });
};

exports.updateProfile = (req, res) => {

    const { name, email } = req.body;

    User.updateUser(
        req.user.id,
        {
            name,
            email
        },
        (err, result) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message: "Profile Updated"
            });
        }
    );
};

exports.deleteProfile = (req, res) => {

    User.deleteUser(
        req.user.id,
        (err, result) => {

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                message: "User Deleted"
            });
        }
    );
};

exports.logout = (req, res) => {

    res.json({
        message: "Logout Successful"
    });
};

exports.login = (req, res) => {

    const { email, password } = req.body;

    User.findUserByEmail(email, async (err, result) => {

        if(err){
            return res.status(500).json(err);
        }

        if(result.length === 0){
            return res.status(404).json({
                message: "User not found"
            });
        }

        const user = result[0];

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if(!isMatch){
            return res.status(401).json({
                message: "Invalid Password"
            });
        }

        const token = jwt.sign(
            {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1d"
            }
        );

        res.json({
            message: "Login Successful",
            token
        });
    });
};
exports.uploadProfileImage = (req, res) => {
    if(!req.file){
        return res.status(400).json({
            success: false,
            message: "Image file is required"
        });
    }
    // get current user
    User.getUserById(
        req.user.id,
        (err, result) => {
            if(err){
                console.log(err);
                return res.status(500).json({
                    success: false,
                    message: "Internal Server Error"
                });
            }
            const oldImage =
                result[0].profileImage;
            // delete old image if exists
            if(oldImage){
                const oldImagePath =
                    path.join(
                        __dirname,
                        "../uploads",
                        oldImage
                    );
                if(fs.existsSync(oldImagePath)){
                    fs.unlinkSync(oldImagePath);
                }
            }
            // save new image
            const imagePath =
                req.file.filename;
            User.updateProfileImage(
                req.user.id,
                imagePath,
                (err, updateResult) => {
                    if(err){
                        console.log(err);
                        return res.status(500).json({
                            success: false,
                            message:
                            "Internal Server Error"
                        });
                    }
                    res.json({
                        success: true,
                        message:
                        "Profile image updated successfully",
                        imageUrl:
                        `http://localhost:5000/uploads/${imagePath}`
                    });
                }
            );
        }
    );
};