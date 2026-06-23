const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/locations.json');

function findAll() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
}

module.exports = { findAll };
