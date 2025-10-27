const express = require('express');
const auth = require('../middleware/authMiddleware');
const { createCommunity, joinCommunity } = require('../controllers/communityController');
const router = express.Router();

router.post('/', auth, createCommunity);
router.post('/:communityId/join', auth, joinCommunity);

module.exports = router;
