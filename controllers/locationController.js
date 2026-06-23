const Location = require('../models/locationModel');

function getAll(req, res) {
  res.json(Location.findAll());
}

module.exports = { getAll };
