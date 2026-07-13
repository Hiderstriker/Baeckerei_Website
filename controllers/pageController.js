const Product = require('../models/productModel');
const Location = require('../models/locationModel');
const Job = require('../models/jobModel');
const Config = require('../models/configModel');

function home(req, res) {
  const products = Product.findAll();
  res.render('index', {
    title: 'Kruste & Korn – Frisch gebacken, täglich neu',
    heroConfig: Config.get(),
    featuredProducts: products.filter(p => !p.seasonal).slice(0, 4),
    seasonalProducts: products.filter(p => p.seasonal),
    locations: Location.findAll()
  });
}

function products(req, res) {
  const all = Product.findAll().filter(p => !p.seasonal);
  const categories = [...new Set(all.map(p => p.category))].sort();
  const allergenSet = new Set();
  all.forEach(p => p.allergens.forEach(a => allergenSet.add(a)));
  const allergens = [...allergenSet].sort();

  res.render('products', {
    title: 'Produkte – Kruste & Korn',
    products: all,
    categories,
    allergens
  });
}

function productDetail(req, res) {
  const product = Product.findById(req.params.id);
  if (!product) {
    return res.status(404).render('product-detail', {
      title: 'Produkt nicht gefunden – Kruste & Korn',
      product: null
    });
  }
  res.render('product-detail', {
    title: product.name + ' – Kruste & Korn',
    product
  });
}

function seasonal(req, res) {
  res.render('seasonal', {
    title: 'Saisonale Produkte – Kruste & Korn',
    products: Product.findAll().filter(p => p.seasonal)
  });
}

function about(req, res) {
  res.render('about', { title: 'Über uns – Kruste & Korn' });
}

function locations(req, res) {
  res.render('locations', {
    title: 'Standorte – Kruste & Korn',
    locations: Location.findAll()
  });
}

function order(req, res) {
  res.render('order', {
    title: 'Vorbestellung – Kruste & Korn',
    locations: Location.findAll(),
    loggedIn: !!req.session.user
  });
}

function jobs(req, res) {
  res.render('jobs', {
    title: 'Stellenangebote – Kruste & Korn',
    jobs: Job.findAll()
  });
}

function contact(req, res) {
  res.render('contact', {
    title: 'Kontakt – Kruste & Korn',
    presetSubject: req.query.subject || ''
  });
}

function login(req, res) {
  const redirect = req.query.redirect || '/';
  if (req.session.user) return res.redirect(redirect);
  res.render('login', {
    title: 'Anmelden – Kruste & Korn',
    redirect
  });
}

function admin(req, res) {
  res.render('admin', {
    title: 'Admin – Kruste & Korn',
    products: Product.findAll(),
    heroConfig: Config.get(),
    allowed: !!(req.session.user && req.session.user.role === 'admin')
  });
}

function impressum(req, res) {
  res.render('impressum', { title: 'Impressum – Kruste & Korn' });
}

function datenschutz(req, res) {
  res.render('datenschutz', { title: 'Datenschutz – Kruste & Korn' });
}

function agb(req, res) {
  res.render('agb', { title: 'AGB – Kruste & Korn' });
}

module.exports = {
  home, products, productDetail, seasonal, about, locations,
  order, jobs, contact, login, admin, impressum, datenschutz, agb
};
