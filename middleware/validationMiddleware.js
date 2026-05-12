exports.validateTask = (req, res, next) => {

    const { title, status } = req.body;

    const validStatuses = [
        "pending",
        "in-progress",
        "completed"
    ];

    if(req.method === "POST"){

        if(title === undefined){

            return res.status(400).json({
                success: false,
                message: "Title is required"
            });
        }

        if(
            title === null ||
            typeof title !== "string" ||
            title.trim() === ""
        ){

            return res.status(400).json({
                success: false,
                message:
                "Title must be a non-empty string"
            });
        }
    }

    if(req.method === "PUT"){

        // BOTH fields required
        if(
            title === undefined ||
            status === undefined
        ){

            return res.status(400).json({
                success: false,
                message:
                "Both title and status are required"
            });
        }

        // title validation
        if(
            title === null ||
            typeof title !== "string" ||
            title.trim() === ""
        ){

            return res.status(400).json({
                success: false,
                message:
                "Title must be a non-empty string"
            });
        }

        // status validation
        if(
            status === null ||
            typeof status !== "string" ||
            !validStatuses.includes(status)
        ){

            return res.status(400).json({
                success: false,
                message:
                "Invalid status. Allowed values: pending, in-progress, completed"
            });
        }
    }

    next();
};

exports.validateTaskId = (req, res, next) => {

    const id = req.params.id;

    if(
        isNaN(id) ||
        Number(id) <= 0
    ){

        return res.status(400).json({
            success: false,
            message: "Invalid task ID"
        });
    }

    next();
};

exports.validateUser = (req, res, next) => {

    const {
        name,
        email,
        password,
        role
    } = req.body;

    const validRoles = [
        "admin",
        "manager",
        "employee"
    ];

    // name validation
    if(
        !name ||
        typeof name !== "string" ||
        name.trim() === ""
    ){

        return res.status(400).json({
            success: false,
            message: "Valid name is required"
        });
    }

    // email validation
    if(
        !email ||
        typeof email !== "string" ||
        !email.includes("@")
    ){

        return res.status(400).json({
            success: false,
            message: "Valid email is required"
        });
    }

    // password validation
    if(
        !password ||
        typeof password !== "string" ||
        password.length < 6
    ){

        return res.status(400).json({
            success: false,
            message:
            "Password must be at least 6 characters"
        });
    }

    // role validation
    if(
        role &&
        !validRoles.includes(role)
    ){

        return res.status(400).json({
            success: false,
            message:
            "Invalid role. Allowed values: admin, manager, employee"
        });
    }

    next();
};