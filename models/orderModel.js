const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/orders.json');

function findAll() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
}

function findById(id) {
  return findAll().find(o => o.id === id);
}

function create(order) {
  const orders = findAll();
  const newOrder = { id: 'ord-' + Date.now(), status: 'pending', createdAt: new Date().toISOString(), ...order };
  orders.push(newOrder);
  fs.writeFileSync(dataPath, JSON.stringify(orders, null, 2), 'utf-8');
  return newOrder;
}

module.exports = { findAll, findById, create };
