const express = require('express');
const fs = require('fs');
const path = require('path');

const router = express.Router();
const dataPath = path.join(__dirname, '../data/users.json');

function readUsers() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
}

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'E-Mail und Passwort erforderlich' });
  }
  const user = readUsers().find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ error: 'E-Mail oder Passwort falsch' });
  }
  req.session.user = { id: user.id, name: user.name, email: user.email, role: user.role };
  res.json({ success: true, user: req.session.user });
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.json({ success: true });
  });
});

router.get('/me', (req, res) => {
  if (!req.session.user) {
    return res.status(401).json({ user: null });
  }
  res.json({ user: req.session.user });
});

router.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ error: 'Alle Felder sind erforderlich' });
  }
  const users = readUsers();
  if (users.find(u => u.email === email)) {
    return res.status(409).json({ error: 'E-Mail bereits registriert' });
  }
  const newUser = {
    id: 'u' + Date.now(),
    name,
    email,
    password,
    role: 'kunde'
  };
  users.push(newUser);
  const dataFile = path.join(__dirname, '../data/users.json');
  fs.writeFileSync(dataFile, JSON.stringify(users, null, 2), 'utf-8');
  req.session.user = { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role };
  res.status(201).json({ success: true, user: req.session.user });
});

module.exports = router;
