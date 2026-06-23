const Order = require('../models/orderModel');

function getAll(req, res) {
  const orders = Order.findAll();
  if (req.session.user.role === 'admin') {
    return res.json(orders);
  }
  res.json(orders.filter(o => o.userId === req.session.user.id));
}

function getOne(req, res) {
  const order = Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Bestellung nicht gefunden' });
  if (order.userId !== req.session.user.id && req.session.user.role !== 'admin') {
    return res.status(403).json({ error: 'Keine Berechtigung' });
  }
  res.json(order);
}

function create(req, res) {
  const { items, locationId, locationName, pickupDate, pickupTime, paymentMethod } = req.body;
  if (!items || !items.length || !locationId || !pickupDate || !pickupTime || !paymentMethod) {
    return res.status(400).json({ error: 'Alle Bestelldaten erforderlich' });
  }
  const totalPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = Order.create({
    userId: req.session.user.id,
    userName: req.session.user.name,
    items,
    locationId,
    locationName,
    pickupDate,
    pickupTime,
    totalPrice: Math.round(totalPrice * 100) / 100,
    paymentMethod
  });
  res.status(201).json(order);
}

module.exports = { getAll, getOne, create };
