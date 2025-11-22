const User = require('../models/usersModel');

// GET all users
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    return res.json(users);
  } catch (err) {
    return res.status(500).json({ error: "Server error" });
  }
};

// CREATE user
exports.createUser = async (req, res) => {
  try {
    const user = new User(req.body);
    await user.save();
    return res.json({ message: "User created!", user });s
  } catch (err) {
    return res.status(400).json({ error: "Error creating user" });
  }
};

// UPDATE user
exports.updateUser = async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(
      req.params.id, 
      req.body, 
      { new: true }
    );
    return res.json({ message: "User updated!", updated });
  } catch (err) {
    return res.status(400).json({ error: "Error updating user" });
  }
};

// DELETE user
exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    return res.json({ message: "User deleted!" });
  } catch (err) {
    return res.status(400).json({ error: "Error deleting user" });
  }
};

exports.registerOrLogin = async (req, res) => {
  try {
    const { name, email, program } = req.body;

    let user = await User.findOne({ email });

    if (!user) {
      user = await User.create({ name, email, program });
    }

    return res.status(200).json({
      success: true,
      message: "User authenticated",
      user,
    });

  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};