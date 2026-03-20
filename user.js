// backend/src/routes/users.js
const express = require('express');
const router = express.Router();
const { db } = require('../db');
const { nanoid } = require('nanoid');

router.post('/', async (req, res) => {
  await db.read();
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: 'name required' });
  const user = { id: nanoid(), name };
  db.data.users.push(user);
  await db.write();
  res.status(201).json(user);
});

router.get('/', async (req, res) => {
  await db.read();
  res.json(db.data.users);
});

router.get('/:id', async (req, res) => {
  await db.read();
  const user = db.data.users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'not found' });
  res.json(user);
});

module.exports = router;