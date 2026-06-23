const Product = require('../models/productModel');

function getAll(req, res) {
  let products = Product.findAll();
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
}

function getSeasonal(req, res) {
  res.json(Product.findAll().filter(p => p.seasonal));
}

function getCategories(req, res) {
  const categories = [...new Set(Product.findAll().map(p => p.category))];
  res.json(categories);
}

function getOne(req, res) {
  const product = Product.findById(req.params.id);
  if (!product) return res.status(404).json({ error: 'Produkt nicht gefunden' });
  res.json(product);
}

function create(req, res) {
  res.status(201).json(Product.create(req.body));
}

function update(req, res) {
  const updated = Product.update(req.params.id, req.body);
  if (!updated) return res.status(404).json({ error: 'Produkt nicht gefunden' });
  res.json(updated);
}

function remove(req, res) {
  const ok = Product.remove(req.params.id);
  if (!ok) return res.status(404).json({ error: 'Produkt nicht gefunden' });
  res.json({ success: true });
}

module.exports = { getAll, getSeasonal, getCategories, getOne, create, update, remove };
