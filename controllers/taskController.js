const Task = require("../models/taskModel");

exports.createTask = (req, res) => {

    const { title, time } = req.body;

    Task.createTask(
        {
            title,
            userId: req.user.id
        },
        (err, result) => {

            if(err){

                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: "Internal Server Error"
                });
            }

            Task.getTaskById(
                result.insertId,
                (err, taskResult) => {

                    if(err){

                        console.log(err);

                        return res.status(500).json({
                            success: false,
                            message: "Internal Server Error"
                        });
                    }

                    res.json({
                        message: "Task Created Successfully",

                        createdBy: req.user.id,

                        task: taskResult[0]
                    });
                }
            );
        }
    );
};

exports.getTasks = (req, res) => {

    Task.getTasks((err, result) => {

        if(err){

            console.log(err);

            return res.status(500).json({
                success: false,
                message: "Internal Server Error"
            });
        }

        res.json(result);
    });
};

exports.updateTaskStatus = (req, res) => {

    const { status } = req.body;

    const taskId = req.params.id;

    Task.getTaskById(
        taskId,
        (err, oldTaskResult) => {

            if(err){

                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: "Internal Server Error"
                });
            }

            if(oldTaskResult.length === 0){

                return res.status(404).json({
                    success: false,
                    message: "Task not found"
                });
            }

            const oldTask = oldTaskResult[0];

            Task.updateTaskStatus(
                taskId,
                status,
                (err, result) => {

                    if(err){

                        console.log(err);

                        return res.status(500).json({
                            success: false,
                            message: "Internal Server Error"
                        });
                    }

                    res.json({

                        message: "Task Status Updated",

                        taskId: oldTask.id,

                        title: oldTask.title,

                        createdBy: oldTask.userId,

                        statusChanged: {
                            from: oldTask.status,
                            to: status
                        },

                        updatedBy: req.user.id
                    });
                }
            );
        }
    );
};

exports.getTaskById = (req, res) => {

    Task.getTaskById(
        req.params.id,
        (err, result) => {

            if(err){

                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: "Internal Server Error"
                });
            }

            if(result.length === 0){

                return res.status(404).json({
                    success: false, 
                    message: "Task not found"
                });
            }

            res.json(result);
        }
    );
};

exports.updateTask = (req, res) => {

    const { title, status } = req.body;

    const taskId = req.params.id;

    Task.getTaskById(
        taskId,
        (err, oldTaskResult) => {

            if(err){

                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: "Internal Server Error"
                });
            }

            if(oldTaskResult.length === 0){

                return res.status(404).json({
                    success: false,
                    message: "Task not found"
                });
            }

            const oldTask = oldTaskResult[0];

            Task.updateTask(
                taskId,
                {
                    title,
                    status
                },
                (err, result) => {

                    if(err){

                        console.log(err);

                        return res.status(500).json({
                            success: false,
                            message: "Internal Server Error"
                        });
                    }

                    res.json({

                        message: "Task Updated",

                        taskId: oldTask.id,

                        changes: {

                            title: {
                                from: oldTask.title,
                                to: title
                            },

                            status: {
                                from: oldTask.status,
                                to: status
                            }
                        },

                        updatedBy: req.user.id
                    });
                }
            );
        }
    );
};

exports.deleteTask = (req, res) => {

    const taskId = req.params.id;

    Task.getTaskById(
        taskId,
        (err, oldTaskResult) => {

            if(err){

                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: "Internal Server Error"
                });
            }

            if(oldTaskResult.length === 0){

                return res.status(404).json({
                    success: false,
                    message: "Task not found"
                }); 
            }

const deletedTask = oldTaskResult[0];

            Task.deleteTask(
                taskId,
                (err, result) => {

                    if(err){

                        console.log(err);

                        return res.status(500).json({
                            success: false,
                            message: "Internal Server Error"
                        });
                    }

                    res.json({

                        message: "Task Deleted",

                        deletedBy: req.user.id,

                        deletedTask
                    });
                }
            );
        }
    );
};