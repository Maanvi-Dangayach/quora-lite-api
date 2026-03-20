// backend/src/routes/answers.js
const express = require('express');
const router = express.Router();
const { db } = require('../db');
const { nanoid } = require('nanoid');

/**
 * @swagger
 * components:
 *   schemas:
 *     Answer:
 *       type: object
 *       required:
 *         - body
 *         - userId
 *       properties:
 *         id:
 *           type: string
 *           description: Unique answer identifier
 *         questionId:
 *           type: string
 *           description: ID of the question being answered
 *         body:
 *           type: string
 *           description: Answer content
 *         userId:
 *           type: string
 *           description: ID of the user who provided the answer
 *         votes:
 *           type: number
 *           description: Vote count for the answer
 *         createdAt:
 *           type: number
 *           description: Timestamp when the answer was created
 */

/**
 * @swagger
 * /questions/{questionId}/answers:
 *   post:
 *     summary: Create an answer to a question
 *     description: Posts a new answer to a specific question
 *     tags:
 *       - Answers
 *     parameters:
 *       - in: path
 *         name: questionId
 *         schema:
 *           type: string
 *         required: true
 *         description: Question ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - body
 *               - userId
 *             properties:
 *               body:
 *                 type: string
 *                 example: "You can learn JavaScript through online courses and practice."
 *               userId:
 *                 type: string
 *                 example: "V1StGXR_Z5j"
 *     responses:
 *       201:
 *         description: Answer created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Answer'
 *       400:
 *         description: Body and userId are required
 *       404:
 *         description: Question not found
 */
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

/**
 * @swagger
 * /answers/{id}/vote:
 *   post:
 *     summary: Vote on an answer
 *     description: Upvote or downvote an answer
 *     tags:
 *       - Answers
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Answer ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - delta
 *             properties:
 *               delta:
 *                 type: number
 *                 enum: [-1, 1]
 *                 example: 1
 *                 description: Vote direction (1 for upvote, -1 for downvote)
 *     responses:
 *       200:
 *         description: Vote recorded successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Answer'
 *       404:
 *         description: Answer not found
 */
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
