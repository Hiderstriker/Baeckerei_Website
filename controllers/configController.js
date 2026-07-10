const Config = require('../models/configModel');

function update(req, res) {
  const { heroTitle, heroText } = req.body;
  if (!heroTitle || !heroText) {
    return res.status(400).json({ error: 'Titel und Text erforderlich' });
  }
  res.json(Config.update({ heroTitle, heroText }));
}

module.exports = { update };
