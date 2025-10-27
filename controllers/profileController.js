const User = require('../models/User');

exports.updateProfile = async (req, res) => {
  try {
    const { username, bio } = req.body;
    if (!username && !bio) return res.status(400).json({ error: 'Invalid request body' });

    const user = await User.findById(req.user._id);
    if (username) user.username = username.trim();
    if (bio) user.bio = bio.trim();
    await user.save();

    res.status(200).json({ message: 'Profile updated successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.uploadProfilePicture = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No image provided' });

    const filePath = `/uploads/profile/${req.file.filename}`;
    const user = await User.findById(req.user._id);
    user.profilePicture = filePath;
    await user.save();

    res.status(200).json({ message: 'Profile picture uploaded successfully', profilePicture: filePath });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
};
