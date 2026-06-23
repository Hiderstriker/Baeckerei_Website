const express = require('express');
const ctrl = require('../controllers/jobController');

const router = express.Router();

router.get('/', ctrl.getAll);

module.exports = router;
