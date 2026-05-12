const db = require("../config/db");

const User = {

    createUser: (data, callback) => {
        db.query(
            "INSERT INTO users(name,email,password,role) VALUES(?,?,?,?)",
            [data.name, data.email, data.password, data.role],
            callback
        );
    },
    updateUser: (id, data, callback) => {
        db.query(
            "UPDATE users SET name=?, email=? WHERE id=?",
            [data.name, data.email, id],
            callback
        );
    },
    getUserById: (id, callback) => {

        db.query(
            "SELECT * FROM users WHERE id=?",
            [id],
            callback
        );
    },
    findUserByEmail: (email, callback) => {
        db.query(
            "SELECT * FROM users WHERE email=?",
            [email],
            callback
        );
    },
    updateProfileImage: (id, imagePath, callback) => {

        db.query(
            "UPDATE users SET profileImage=? WHERE id=?",
            [imagePath, id],
            callback
        );
    },
    deleteUser: (id, callback) =>{
        db.query(
            "DELETE FROM users WHERE id=?",
            [id],
            callback
        );
    }
};

module.exports = User;