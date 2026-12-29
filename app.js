const express = require("express");
const app = express();
const connectDB = require("./config/database");
const userRoutes = require("./Routes/userRoutes");
require("dotenv").config();

// Connect to the database
connectDB();

//middleware
app.use(express.json());

//routes
app.use("/api/users", userRoutes);

//start the server
const PORT = process.env.PORT || 4050;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
