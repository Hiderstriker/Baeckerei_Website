const express = require('express');
const ctrl = require('../controllers/orderController');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();

router.get('/', requireAuth, ctrl.getAll);
router.get('/:id', requireAuth, ctrl.getOne);
router.post('/', requireAuth, ctrl.create);

module.exports = router;
