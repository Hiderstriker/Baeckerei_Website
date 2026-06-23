const express = require('express');
const ctrl = require('../controllers/pageController');

const router = express.Router();

router.get('/', ctrl.home);
router.get('/products', ctrl.products);
router.get('/products/:id', ctrl.productDetail);
router.get('/seasonal', ctrl.seasonal);
router.get('/about', ctrl.about);
router.get('/locations', ctrl.locations);
router.get('/order', ctrl.order);
router.get('/jobs', ctrl.jobs);
router.get('/contact', ctrl.contact);
router.get('/login', ctrl.login);
router.get('/admin', ctrl.admin);
router.get('/impressum', ctrl.impressum);
router.get('/datenschutz', ctrl.datenschutz);
router.get('/agb', ctrl.agb);

module.exports = router;
