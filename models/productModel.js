const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/products.json');

function findAll() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
}

function findById(id) {
  return findAll().find(p => p.id === id);
}

function create(product) {
  const products = findAll();
  const newProduct = {
    id: String(Date.now()),
    ...product,
    available: product.available ?? true,
    seasonal: product.seasonal ?? false
  };
  products.push(newProduct);
  save(products);
  return newProduct;
}

function update(id, changes) {
  const products = findAll();
  const idx = products.findIndex(p => p.id === id);
  if (idx === -1) return null;
  products[idx] = { ...products[idx], ...changes, id: products[idx].id };
  save(products);
  return products[idx];
}

function remove(id) {
  const products = findAll();
  const idx = products.findIndex(p => p.id === id);
  if (idx === -1) return false;
  products.splice(idx, 1);
  save(products);
  return true;
}

function save(products) {
  fs.writeFileSync(dataPath, JSON.stringify(products, null, 2), 'utf-8');
}

module.exports = { findAll, findById, create, update, remove };
