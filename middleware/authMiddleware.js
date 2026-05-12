const jwt = require("jsonwebtoken");

module.exports = (req, res, next) => {

    const authHeader =
        req.header("Authorization");

    if(!authHeader){

        return res.status(401).json({
            success: false,
            message: "Access Denied"
        });
    }

    try{

        // Remove "Bearer " part
        const token =
            authHeader.split(" ")[1];

        if(!token){

            return res.status(401).json({
                success: false,
                message: "Token missing"
            });
        }

        const verified = jwt.verify(

            token,

            process.env.JWT_SECRET
        );

        req.user = verified;

        next();

    } catch(err){

        console.log(err);

        return res.status(400).json({
            success: false,
            message: "Invalid Token"
        });
    }
};