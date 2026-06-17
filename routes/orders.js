const express = require('express');
const fs = require('fs');
const path = require('path');
const { requireAuth } = require('../middleware/auth');

const router = express.Router();
const dataPath = path.join(__dirname, '../data/orders.json');

function readOrders() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
}

function writeOrders(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), 'utf-8');
}

router.get('/', requireAuth, (req, res) => {
  const orders = readOrders();
  if (req.session.user.role === 'admin') {
    return res.json(orders);
  }
  res.json(orders.filter(o => o.userId === req.session.user.id));
});

router.get('/:id', requireAuth, (req, res) => {
  const orders = readOrders();
  const order = orders.find(o => o.id === req.params.id);
  if (!order) return res.status(404).json({ error: 'Bestellung nicht gefunden' });
  if (order.userId !== req.session.user.id && req.session.user.role !== 'admin') {
    return res.status(403).json({ error: 'Keine Berechtigung' });
  }
  res.json(order);
});

router.post('/', requireAuth, (req, res) => {
  const { items, locationId, locationName, pickupDate, pickupTime, paymentMethod } = req.body;
  if (!items || !items.length || !locationId || !pickupDate || !pickupTime || !paymentMethod) {
    return res.status(400).json({ error: 'Alle Bestelldaten erforderlich' });
  }
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = {
    id: 'ord-' + Date.now(),
    userId: req.session.user.id,
    userName: req.session.user.name,
    items,
    locationId,
    locationName,
    pickupDate,
    pickupTime,
    totalPrice: Math.round(totalPrice * 100) / 100,
    paymentMethod,
    status: 'pending',
    createdAt: new Date().toISOString()
  };
  const orders = readOrders();
  orders.push(order);
  writeOrders(orders);
  res.status(201).json(order);
});

module.exports = router;
