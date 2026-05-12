const db = require("../config/db");

const Task = {

    createTask: (data, callback) => {

        db.query(
            "INSERT INTO tasks(title,userId) VALUES(?,?)",
            [data.title, data.userId],
            callback
        );
    },

    getTasks: (callback) => {

        db.query(
            "SELECT * FROM tasks",
            callback
        );
    },

    updateStatus: (id, status, callback) => {

        db.query(
            "UPDATE tasks SET status=? WHERE id=?",
            [status, id],
            callback
        );
    },

    getTaskById: (id, callback) => {

        db.query(
            "SELECT * FROM tasks WHERE id=?",
            [id],
            callback
        );
    },

    updateTask: (id, data, callback) => {

        db.query(
            "UPDATE tasks SET title=?, status=? WHERE id=?",
            [data.title, data.status, id],
            callback
        );
    },
    
    updateTaskStatus: (id, status, callback) => {

        db.query(
            "UPDATE tasks SET status=? WHERE id=?",
            [status, id],
            callback
        );
    },

    deleteTask: (id, callback) => {

        db.query(
            "DELETE FROM tasks WHERE id=?",
            [id],
            callback
        );
    }
};

module.exports = Task;