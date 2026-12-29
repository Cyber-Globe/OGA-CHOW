const express = require("express");
const router = express.Router();
const { createUser, loginUser } = require("../Controller/UserServices");

router.post("/create", createUser); // This route handles user registration by calling the createUser function from UserServices.js when a POST request is made to /register.
router.post("/login", loginUser); // This route handles user login by calling the loginUser function from UserServices.js when a POST request is made to /login.

module.exports = router; // This line exports the router object, which contains the defined routes for user registration and login. It allows other parts of the application to use these routes by importing this module.
