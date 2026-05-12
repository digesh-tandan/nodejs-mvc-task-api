module.exports = (allowedFields) => {

    return (req, res, next) => {

        const requestFields = Object.keys(req.body);

        // find invalid fields
        const invalidFields = requestFields.filter(
            (field) => !allowedFields.includes(field)
        );

        // if invalid field exists
        if(invalidFields.length > 0){

            return res.status(400).json({
                success: false,
                message:
                    `Invalid field(s): ${invalidFields.join(", ")}`,

                allowedFields
            });
        }

        next();
    };
};