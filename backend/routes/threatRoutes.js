const express = require('express');
const { detectThreat } = require('../controllers/threatDetectionController');
const router = express.Router();
router.post('/detect', detectThreat);
module.exports = router;
