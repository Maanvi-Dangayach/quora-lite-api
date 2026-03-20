// backend/src/routes/questions.js
const express = require('express');
const router = express.Router();
const { db } = require('../db');
const { nanoid } = require('nanoid');

/**
 * @swagger
 * components:
 *   schemas:
 *     Question:
 *       type: object
 *       required:
 *         - title
 *         - userId
 *       properties:
 *         id:
 *           type: string
 *           description: Unique question identifier
 *         title:
 *           type: string
 *           description: Question title
 *         body:
 *           type: string
 *           description: Question body/description
 *         userId:
 *           type: string
 *           description: ID of the user who asked the question
 *         createdAt:
 *           type: number
 *           description: Timestamp when the question was created
 *         answers:
 *           type: array
 *           description: Array of answers to the question
 */

/**
 * @swagger
 * /questions:
 *   post:
 *     summary: Create a new question
 *     description: Creates a new question posted by a user
 *     tags:
 *       - Questions
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - userId
 *             properties:
 *               title:
 *                 type: string
 *                 example: "How do I learn JavaScript?"
 *               body:
 *                 type: string
 *                 example: "I'm new to programming and want to learn JavaScript."
 *               userId:
 *                 type: string
 *                 example: "V1StGXR_Z5j"
 *     responses:
 *       201:
 *         description: Question created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Question'
 *       400:
 *         description: Title and userId are required
 */
router.post('/', async (req, res) => {
  await db.read();
  const { title, body, userId } = req.body;
  if (!title || !userId) return res.status(400).json({ error: 'title and userId required' });
  const question = { id: nanoid(), title, body: body || '', userId, createdAt: Date.now() };
  db.data.questions.push(question);
  await db.write();
  res.status(201).json(question);
});

/**
 * @swagger
 * /questions:
 *   get:
 *     summary: Get all questions
 *     description: Retrieves a list of all questions
 *     tags:
 *       - Questions
 *     responses:
 *       200:
 *         description: List of all questions
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Question'
 */
router.get('/', async (req, res) => {
  await db.read();
  res.json(db.data.questions);
});

/**
 * @swagger
 * /questions/{id}:
 *   get:
 *     summary: Get a question by ID with all answers
 *     description: Retrieves a specific question and all its answers
 *     tags:
 *       - Questions
 *     parameters:
 *       - in: path
 *         name: id
 *         schema:
 *           type: string
 *         required: true
 *         description: Question ID
 *     responses:
 *       200:
 *         description: Question found with answers
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Question'
 *       404:
 *         description: Question not found
 */
router.get('/:id', async (req, res) => {
  await db.read();
  const q = db.data.questions.find(x => x.id === req.params.id);
  if (!q) return res.status(404).json({ error: 'not found' });
  const answers = db.data.answers.filter(a => a.questionId === q.id);
  res.json({ ...q, answers });
});

module.exports = router;
