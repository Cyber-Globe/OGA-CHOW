//give me usermodel.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },
    phone: {
      type: String,
      required: true,
    },
    gender: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
); // This option adds createdAt and updatedAt fields to the schema, which automatically track when a user document is created and last updated.

module.exports = mongoose.model("User", userSchema); // This line exports the User model, which is created using the userSchema defined above. The model represents the "User" collection in the MongoDB database and allows for interaction with user documents, such as creating, reading, updating, and deleting users.
