module.exports = (err, req, res, next) => {

    console.log(err);

    // invalid JSON
    if(err instanceof SyntaxError){

        return res.status(400).json({
            success: false,
            message: "Invalid JSON format"
        });
    }

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
};