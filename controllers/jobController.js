const Job = require('../models/jobModel');

function getAll(req, res) {
  res.json(Job.findAll());
}

module.exports = { getAll };
