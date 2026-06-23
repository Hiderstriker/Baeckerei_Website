const express = require('express');
const ctrl = require('../controllers/productController');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();

router.get('/', ctrl.getAll);
router.get('/seasonal', ctrl.getSeasonal);
router.get('/categories', ctrl.getCategories);
router.get('/:id', ctrl.getOne);
router.post('/', requireAdmin, ctrl.create);
router.put('/:id', requireAdmin, ctrl.update);
router.delete('/:id', requireAdmin, ctrl.remove);

module.exports = router;
