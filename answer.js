// backend/src/routes/answers.js
const express = require('express');
const router = express.Router();
const { db } = require('../db');
const { nanoid } = require('nanoid');

router.post('/:questionId/answers', async (req, res) => {
  await db.read();
  const { questionId } = req.params;
  const { body, userId } = req.body;
  if (!body || !userId) return res.status(400).json({ error: 'body and userId required' });
  const q = db.data.questions.find(x => x.id === questionId);
  if (!q) return res.status(404).json({ error: 'question not found' });
  const answer = { id: nanoid(), questionId, body, userId, votes: 0, createdAt: Date.now() };
  db.data.answers.push(answer);
  await db.write();
  res.status(201).json(answer);
});

router.post('/:id/vote', async (req, res) => {
  await db.read();
  const { id } = req.params;
  const { delta } = req.body;
  const ans = db.data.answers.find(a => a.id === id);
  if (!ans) return res.status(404).json({ error: 'answer not found' });
  ans.votes = (ans.votes || 0) + (delta === -1 ? -1 : 1);
  await db.write();
  res.json(ans);
});

module.exports = router;