const express = require('express');
const fs = require('fs');
const path = require('path');
const { requireAdmin } = require('../middleware/auth');

const router = express.Router();
const dataPath = path.join(__dirname, '../data/products.json');

function readProducts() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
}

function writeProducts(data) {
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2), 'utf-8');
}

router.get('/', (req, res) => {
  let products = readProducts();
  const { search, category, allergen, sort } = req.query;

  if (search) {
    const q = search.toLowerCase();
    products = products.filter(p => p.name.toLowerCase().includes(q));
  }
  if (category) {
    products = products.filter(p => p.category === category);
  }
  if (allergen) {
    products = products.filter(p => !p.allergens.includes(allergen));
  }
  if (sort === 'price_asc') products.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') products.sort((a, b) => b.price - a.price);
  if (sort === 'name') products.sort((a, b) => a.name.localeCompare(b.name));

  res.json(products);
});

router.get('/seasonal', (req, res) => {
  const products = readProducts().filter(p => p.seasonal);
  res.json(products);
});

router.get('/categories', (req, res) => {
  const products = readProducts();
  const categories = [...new Set(products.map(p => p.category))];
  res.json(categories);
});

router.get('/:id', (req, res) => {
  const product = readProducts().find(p => p.id === req.params.id);
  if (!product) return res.status(404).json({ error: 'Produkt nicht gefunden' });
  res.json(product);
});

router.post('/', requireAdmin, (req, res) => {
  const products = readProducts();
  const newProduct = {
    id: String(Date.now()),
    ...req.body,
    available: req.body.available ?? true,
    seasonal: req.body.seasonal ?? false
  };
  products.push(newProduct);
  writeProducts(products);
  res.status(201).json(newProduct);
});

router.put('/:id', requireAdmin, (req, res) => {
  const products = readProducts();
  const idx = products.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Produkt nicht gefunden' });
  products[idx] = { ...products[idx], ...req.body, id: products[idx].id };
  writeProducts(products);
  res.json(products[idx]);
});

router.delete('/:id', requireAdmin, (req, res) => {
  const products = readProducts();
  const idx = products.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Produkt nicht gefunden' });
  products.splice(idx, 1);
  writeProducts(products);
  res.json({ success: true });
});

module.exports = router;
