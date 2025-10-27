const express = require('express');
const auth = require('../middleware/authMiddleware');
const { shareResource } = require('../controllers/resourceController');
const router = express.Router();

router.post('/', auth, shareResource);

module.exports = router;
