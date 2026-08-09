const User = require("../models/User");

const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    res.json(user);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, username, bio } = req.body;

    const existingUser = await User.findOne({
      username,
      _id: { $ne: req.user._id },
    });

    if (existingUser) {
      return res.status(400).json({
        message: "Username already exists",
      });
    }

    const user = await User.findById(req.user._id);

    user.name = name || user.name;
    user.username = username || user.username;
    user.bio = bio || user.bio;

    await user.save();

    res.json({
      message: "Profile Updated Successfully",
      user,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
const getPublicProfile = async (req, res) => {
  try {
    const { username } = req.params;

    const user = await User.findOne({ username }).select("-password -email");

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const Trip = require("../models/Trip");

    const trips = await Trip.find({
      user: user._id,
    }).sort({
      createdAt: -1,
    });

    res.json({
      user,
      trips,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {
  getProfile,
  updateProfile,
    getPublicProfile,
};
