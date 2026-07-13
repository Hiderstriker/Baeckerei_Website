const Product = require('../models/productModel');
const Location = require('../models/locationModel');
const Job = require('../models/jobModel');
const Config = require('../models/configModel');

function home(req, res) {
  const products = Product.findAll();
  res.render('index', {
    title: 'Krust & Korn – Frisch gebacken, täglich neu',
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
    title: 'Produkte – Krust & Korn',
    products: all,
    categories,
    allergens
  });
}

function productDetail(req, res) {
  const product = Product.findById(req.params.id);
  if (!product) {
    return res.status(404).render('product-detail', {
      title: 'Produkt nicht gefunden – Krust & Korn',
      product: null
    });
  }
  res.render('product-detail', {
    title: product.name + ' – Krust & Korn',
    product
  });
}

function seasonal(req, res) {
  res.render('seasonal', {
    title: 'Saisonale Produkte – Krust & Korn',
    products: Product.findAll().filter(p => p.seasonal)
  });
}

function about(req, res) {
  res.render('about', { title: 'Über uns – Krust & Korn' });
}

function locations(req, res) {
  res.render('locations', {
    title: 'Standorte – Krust & Korn',
    locations: Location.findAll()
  });
}

function order(req, res) {
  res.render('order', {
    title: 'Vorbestellung – Krust & Korn',
    locations: Location.findAll(),
    loggedIn: !!req.session.user
  });
}

function jobs(req, res) {
  res.render('jobs', {
    title: 'Stellenangebote – Krust & Korn',
    jobs: Job.findAll()
  });
}

function contact(req, res) {
  res.render('contact', {
    title: 'Kontakt – Krust & Korn',
    presetSubject: req.query.subject || ''
  });
}

function login(req, res) {
  const redirect = req.query.redirect || '/';
  if (req.session.user) return res.redirect(redirect);
  res.render('login', {
    title: 'Anmelden – Krust & Korn',
    redirect
  });
}

function admin(req, res) {
  res.render('admin', {
    title: 'Admin – Krust & Korn',
    products: Product.findAll(),
    heroConfig: Config.get(),
    allowed: !!(req.session.user && req.session.user.role === 'admin')
  });
}

function impressum(req, res) {
  res.render('impressum', { title: 'Impressum – Krust & Korn' });
}

function datenschutz(req, res) {
  res.render('datenschutz', { title: 'Datenschutz – Krust & Korn' });
}

function agb(req, res) {
  res.render('agb', { title: 'AGB – Krust & Korn' });
}

module.exports = {
  home, products, productDetail, seasonal, about, locations,
  order, jobs, contact, login, admin, impressum, datenschutz, agb
};
