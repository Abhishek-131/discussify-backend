const Community = require('../models/Community');
const User = require('../models/User');

exports.createCommunity = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name || typeof name !== 'string')
      return res.status(400).json({ error: 'Invalid community name' });

    const existing = await Community.findOne({ name });
    if (existing) return res.status(400).json({ error: 'Community name already exists' });

    const community = await Community.create({
      name,
      description: description || '',
      creator: req.user._id,
      members: [req.user._id]
    });

    await User.findByIdAndUpdate(req.user._id, { $push: { communities: community._id } });
    res.status(201).json({ message: 'Community created successfully', community });
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
};

exports.joinCommunity = async (req, res) => {
  try {
    const { communityId } = req.params;
    const community = await Community.findById(communityId);
    if (!community) return res.status(404).json({ error: 'Community not found' });

    if (community.members.includes(req.user._id))
      return res.json({ message: 'Already a member of this community' });

    community.members.push(req.user._id);
    await community.save();
    await User.findByIdAndUpdate(req.user._id, { $push: { communities: community._id } });

    res.json({ message: 'Joined community successfully' });
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
};
