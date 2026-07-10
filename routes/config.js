const express = require('express');
const ctrl = require('../controllers/configController');
const { requireAdmin } = require('../middleware/auth');
const router = express.Router();
router.put('/', requireAdmin, ctrl.update);
module.exports = router;
