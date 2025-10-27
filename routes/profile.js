const express = require('express');
const auth = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');
const { updateProfile, uploadProfilePicture } = require('../controllers/profileController');
const router = express.Router();

router.put('/', auth, updateProfile);
router.post('/picture', auth, upload.single('image'), uploadProfilePicture);

module.exports = router;
