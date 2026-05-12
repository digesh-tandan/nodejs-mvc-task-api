require("dotenv").config();

const express = require("express");

const app = express();

const path = require("path");

app.use(express.json({
    limit: "10kb"
}));

app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

app.get("/", (req, res) => {

    res.json({
        success: true,
        message: "Task Management API Running"
    });
});

const authRoutes = require("./routes/authRoutes");
const taskRoutes = require("./routes/taskRoutes");

app.use("/api/auth", authRoutes);
app.use("/api/tasks", taskRoutes);

app.use((req, res) => {

    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

const errorMiddleware = require("./middleware/errorMiddleware");

app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(
        `Server running on port ${PORT}`
    );
});