const fs = require('fs');
const path = require('path');
const dataPath = path.join(__dirname, '../data/config.json');

function get() {
  return JSON.parse(fs.readFileSync(dataPath, 'utf-8'));
}

function update(changes) {
  const updated = { ...get(), ...changes };
  fs.writeFileSync(dataPath, JSON.stringify(updated, null, 2), 'utf-8');
  return updated;
}

module.exports = { get, update };
