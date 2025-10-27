const Resource = require('../models/Resource');

exports.shareResource = async (req, res) => {
  try {
    const { title, type, link, communityId } = req.body;
    if (!title || !type || !link)
      return res.status(400).json({ error: 'Invalid request body' });

    const validTypes = ['article', 'video', 'document', 'link', 'other'];
    if (!validTypes.includes(type.toLowerCase()))
      return res.status(400).json({ error: 'Invalid resource type' });

    const resource = await Resource.create({
      title: title.trim(),
      type: type.toLowerCase(),
      link: link.trim(),
      sharedBy: req.user._id,
      community: communityId || null
    });

    res.status(201).json({ message: 'Resource shared successfully', resource });
  } catch {
    res.status(500).json({ error: 'Server error' });
  }
};
