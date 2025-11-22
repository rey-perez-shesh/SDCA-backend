const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());
app.use("/api/users", require("../routes/userRoutes"));

mongoose.connect("mongodb://localhost:27017/sdca", {
})
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.get("/", (req, res) => {
  res.send("SDCA API is running");
});

const userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});