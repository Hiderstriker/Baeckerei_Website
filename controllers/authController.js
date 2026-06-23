const User = require('../models/userModel');

function login(req, res) {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'E-Mail und Passwort erforderlich' });
  }
  const user = User.findByEmail(email);
  if (!user || user.password !== password) {
    return res.status(401).json({ error: 'E-Mail oder Passwort falsch' });
  }
  req.session.user = { id: user.id, name: user.name, email: user.email, role: user.role };
  res.json({ success: true, user: req.session.user });
}

function logout(req, res) {
  req.session.destroy(() => {
    res.json({ success: true });
  });
}

function me(req, res) {
  if (!req.session.user) {
    return res.status(401).json({ user: null });
  }
  res.json({ user: req.session.user });
}

function register(req, res) {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Alle Felder sind erforderlich' });
  }
  if (User.findByEmail(email)) {
    return res.status(409).json({ error: 'E-Mail bereits registriert' });
  }
  const newUser = User.create({ name, email, password });
  req.session.user = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role };
  res.status(201).json({ success: true, user: req.session.user });
}

module.exports = { login, logout, me, register };
