const express = require('express');
const session = require('express-session');
const path = require('path');
const { attachUser } = require('./middleware/auth');

const app = express();
const PORT = process.env.PORT || 3001;

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
  secret: 'baeckerei-goldkruste-secret-2026',
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    maxAge: 1000 * 60 * 60 * 8
  }
}));

app.use(express.static(path.join(__dirname, 'public')));
app.use(attachUser);

app.use('/api/products', require('./routes/products'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/orders', require('./routes/orders'));
app.use('/api/locations', require('./routes/locations'));
app.use('/api/jobs', require('./routes/jobs'));
app.use('/api/contact', require('./routes/contact'));
app.use('/api/config', require('./routes/config'));

app.use('/', require('./routes/pages'));

app.use((req, res) => {
  res.status(404).send('Seite nicht gefunden');
});

app.listen(PORT, () => {
  console.log(`Bäckerei Goldkruste läuft auf http://localhost:${PORT}`);
});
