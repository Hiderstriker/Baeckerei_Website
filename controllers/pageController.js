const Product = require('../models/productModel');
const Location = require('../models/locationModel');
const Job = require('../models/jobModel');

function home(req, res) {
  const products = Product.findAll();
  res.render('index', {
    title: 'Bäckerei Goldkruste – Frisch gebacken, täglich neu',
    featuredProducts: products.filter(p => !p.seasonal).slice(0, 4),
    seasonalProducts: products.filter(p => p.seasonal),
    locations: Location.findAll()
  });
}

function products(req, res) {
  let list = Product.findAll().filter(p => !p.seasonal);
  const { search, category, allergen, sort } = req.query;

  if (search) {
    const q = search.toLowerCase();
    list = list.filter(p => p.name.toLowerCase().includes(q));
  }
  if (category) list = list.filter(p => p.category === category);
  if (allergen) list = list.filter(p => !p.allergens.includes(allergen));
  if (sort === 'price_asc') list.sort((a, b) => a.price - b.price);
  if (sort === 'price_desc') list.sort((a, b) => b.price - a.price);
  if (sort === 'name') list.sort((a, b) => a.name.localeCompare(b.name));

  const categories = [...new Set(Product.findAll().map(p => p.category))];

  res.render('products', {
    title: 'Produkte – Bäckerei Goldkruste',
    products: list,
    categories,
    query: { search: search || '', category: category || '', allergen: allergen || '', sort: sort || '' }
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
