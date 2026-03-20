// backend/src/db.js
const { Low } = require('lowdb');
const { JSONFile } = require('lowdb/node');
const path = require('path');

const file = path.join(__dirname, '..', 'data', 'db.json');
const adapter = new JSONFile(file);
const db = new Low(adapter, { users: [], questions: [], answers: [] });

async function init() {
  await db.read();
  if (!db.data) {
    db.data = { users: [], questions: [], answers: [] };
  }
  await db.write();
}

module.exports = { db, init };
