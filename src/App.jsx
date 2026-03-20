// src/App.jsx
import React, { useEffect, useState } from 'react';
import { fetchQuestions } from './api';

export default function App() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchQuestions().then(qs => {
      setQuestions(qs || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  return (
    <div style={{ padding: 20, fontFamily: 'Arial, sans-serif' }}>
      <h1>Quora Lite (Frontend)</h1>
      <p>
        Use the Swagger UI for creating users, questions and answers:
        <a href="/api-docs" target="_blank" rel="noreferrer"> Swagger UI</a>
      </p>

      <h2>Questions</h2>
      {loading ? <p>Loading...</p> : (
        questions.length === 0 ? <p>No questions yet.</p> :
        <ul>
          {questions.map(q => (
            <li key={q.id}>
              <strong>{q.title}</strong> — {q.body || <em>No body</em>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
