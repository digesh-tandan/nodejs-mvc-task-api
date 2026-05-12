const express = require("express");

const router = express.Router();

const taskController = require("../controllers/taskController");

const authMiddleware = require("../middleware/authMiddleware");

const roleMiddleware = require("../middleware/roleMiddleware");

const allowedFields = require("../middleware/allowedFieldsMiddleware");

const {
    validateTask,
    validateTaskId
} = require("../middleware/validationMiddleware");

router.post(
    "/",
    authMiddleware,
    allowedFields([
        "title"
    ]),
    validateTask,
    roleMiddleware("admin", "manager"),
    taskController.createTask
);

router.get(
    "/",
    authMiddleware,
    taskController.getTasks
);

router.get(
    "/:id",
    authMiddleware,
    validateTaskId,
    taskController.getTaskById
);

router.put(
    "/:id/status",
    authMiddleware,
    validateTaskId,
    allowedFields([
        "status"
    ]),
    validateTask,
    taskController.updateTaskStatus
);

router.put(
    "/:id",
    authMiddleware,
    validateTaskId,
    allowedFields([
        "title",
        "status"
    ]),
    validateTask,
    taskController.updateTask
);

router.delete(
    "/:id",
    authMiddleware,
    validateTaskId,
    taskController.deleteTask
);

module.exports = router;