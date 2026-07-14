const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/users.json');

function findAll() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
}

function findByEmail(email) {
  return findAll().find(u => u.email === email);
}

function create(user) {
  const users = findAll();

  const newUser = {
    id: 'u' + Date.now(),
    name: user.name,
    email: user.email,
    passwordHash: user.passwordHash,
    role: 'kunde'
  };

  users.push(newUser);
  fs.writeFileSync(dataPath, JSON.stringify(users, null, 2), 'utf-8');

  return newUser;
}

module.exports = { findAll, findByEmail, create };
