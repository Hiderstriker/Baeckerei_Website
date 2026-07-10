const Product = require('../models/productModel');
const Location = require('../models/locationModel');
const Job = require('../models/jobModel');
const Config = require('../models/configModel');

function home(req, res) {
  const products = Product.findAll();
  res.render('index', {
    title: 'Bäckerei Goldkruste – Frisch gebacken, täglich neu',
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
    title: 'Produkte – Bäckerei Goldkruste',
    products: all,
    categories,
    allergens
  });
}

function productDetail(req, res) {
  const product = Product.findById(req.params.id);
  if (!product) {
    return res.status(404).render('product-detail', {
      title: 'Produkt nicht gefunden – Bäckerei Goldkruste',
      product: null
    });
  }
  res.render('product-detail', {
    title: product.name + ' – Bäckerei Goldkruste',
    product
  });
}

function seasonal(req, res) {
  res.render('seasonal', {
    title: 'Saisonale Produkte – Bäckerei Goldkruste',
    products: Product.findAll().filter(p => p.seasonal)
  });
}

function about(req, res) {
  res.render('about', { title: 'Über uns – Bäckerei Goldkruste' });
}

function locations(req, res) {
  res.render('locations', {
    title: 'Standorte – Bäckerei Goldkruste',
    locations: Location.findAll()
  });
}

function order(req, res) {
  res.render('order', {
    title: 'Vorbestellung – Bäckerei Goldkruste',
    locations: Location.findAll(),
    loggedIn: !!req.session.user
  });
}

function jobs(req, res) {
  res.render('jobs', {
    title: 'Stellenangebote – Bäckerei Goldkruste',
    jobs: Job.findAll()
  });
}

function contact(req, res) {
  res.render('contact', {
    title: 'Kontakt – Bäckerei Goldkruste',
    presetSubject: req.query.subject || ''
  });
}

function login(req, res) {
  const redirect = req.query.redirect || '/';
  if (req.session.user) return res.redirect(redirect);
  res.render('login', {
    title: 'Anmelden – Bäckerei Goldkruste',
    redirect
  });
}

function admin(req, res) {
  res.render('admin', {
    title: 'Admin – Bäckerei Goldkruste',
    products: Product.findAll(),
    heroConfig: Config.get(),
    allowed: !!(req.session.user && req.session.user.role === 'admin')
  });
}

function impressum(req, res) {
  res.render('impressum', { title: 'Impressum – Bäckerei Goldkruste' });
}

function datenschutz(req, res) {
  res.render('datenschutz', { title: 'Datenschutz – Bäckerei Goldkruste' });
}

function agb(req, res) {
  res.render('agb', { title: 'AGB – Bäckerei Goldkruste' });
}

module.exports = {
  home, products, productDetail, seasonal, about, locations,
  order, jobs, contact, login, admin, impressum, datenschutz, agb
};
