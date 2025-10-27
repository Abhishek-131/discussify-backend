const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true },
  name: { type: String, trim: true, default: '' },
  username: { type: String, trim: true, default: '' },
  bio: { type: String, trim: true, maxlength: 300, default: '' },
  profilePicture: { type: String, default: '' },
  communities: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Community' }],
  createdAt: { type: Date, default: Date.now }
});

userSchema.methods.toJSON = function () {
  const obj = this.toObject();
  delete obj.passwordHash;
  return obj;
};

module.exports = mongoose.model('User', userSchema);
