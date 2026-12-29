const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
const userModel = require("../Model/UserModel");

// create a new user
const createUser = async (req, res) => {
  try {
    const { username, email, password, phone, gender } = req.body;
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "User already exists" });
    }
    const phoneExist = await userModel.findOne({ phone });
    if (phoneExist) {
      return res.status(400).json({ message: "Phone number already exists" });
    }
    //hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // create a new user
    const newUser = new userModel({
      username,
      email,
      password: hashedPassword,
      phone,
      gender,
    });
    await newUser.save();
    return res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error creating user" + error.message });
  }
};

//login user
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User does not exist" });
    }
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }
    return res.status(200).json({ message: "Login successful" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Error logging in" + error.message });
  }
};

module.exports = {
  createUser,
  loginUser,
};
