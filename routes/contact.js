const express = require('express');
const ctrl = require('../controllers/contactController');

const router = express.Router();

router.post('/', ctrl.send);

module.exports = router;
