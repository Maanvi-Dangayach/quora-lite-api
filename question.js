// backend/src/routes/questions.js
const express = require('express');
const router = express.Router();
const { db } = require('../db');
const { nanoid } = require('nanoid');

router.post('/', async (req, res) => {
  await db.read();
  const { title, body, userId } = req.body;
  if (!title || !userId) return res.status(400).json({ error: 'title and userId required' });
  const question = { id: nanoid(), title, body: body || '', userId, createdAt: Date.now() };
  db.data.questions.push(question);
  await db.write();
  res.status(201).json(question);
});

router.get('/', async (req, res) => {
  await db.read();
  res.json(db.data.questions);
});

router.get('/:id', async (req, res) => {
  await db.read();
  const q = db.data.questions.find(x => x.id === req.params.id);
  if (!q) return res.status(404).json({ error: 'not found' });
  const answers = db.data.answers.filter(a => a.questionId === q.id);
  res.json({ ...q, answers });
});

module.exports = router;