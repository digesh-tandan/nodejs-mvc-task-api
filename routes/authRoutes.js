const express = require("express");

const router = express.Router();

const authController = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

const allowedFields = require("../middleware/allowedFieldsMiddleware");

const upload = require("../middleware/uploadMiddleware");

const {
    validateUser
} = require("../middleware/validationMiddleware");

// Register User
router.post(
    "/register",
    allowedFields([
        "name",
        "email",
        "password",
        "role"
    ]),
    validateUser,
    authController.register
);

// Login User
router.post(
    "/login",
    allowedFields([
        "email",
        "password"
    ]),
    authController.login
);

// Get Profile
router.get(
    "/profile",
    authMiddleware,
    authController.profile
);

// Update Profile
router.put(
    "/profile",
    authMiddleware,
    allowedFields([
        "name",
        "email"
    ]),
    authController.updateProfile
);

// Delete Profile
router.delete(
    "/profile",
    authMiddleware,
    authController.deleteProfile
);

// Logout
router.post(
    "/logout",
    authMiddleware,
    authController.logout
);

// Upload Image
router.post(
    "/upload-image",
    authMiddleware,
    upload.single("profileImage"),
    authController.uploadProfileImage
);

module.exports = router;