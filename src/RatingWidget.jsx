import React, { useState, useEffect } from 'react';

export default function RatingWidget() {
  const [score, setScore] = useState(5);
  const [comment, setComment] = useState('');
  const [status, setStatus] = useState('');
  const [ratings, setRatings] = useState([]);

  // Fetch ratings when the page loads
  useEffect(() => {
    fetchRatings();
  }, []);

  async function fetchRatings() {
    try {
      const res = await fetch('http://localhost:5000/api/ratings');
      const data = await res.json();
      setRatings(data);
    } catch (err) {
      console.error('Error fetching ratings:', err);
    }
  }

  async function submitRating(e) {
    e.preventDefault();
    try {
      const resp = await fetch('http://localhost:5000/api/ratings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ score, comment })
      });
      if (!resp.ok) throw new Error('Server error');
      setStatus('✅ Rating saved!');
      setComment('');
      fetchRatings(); // refresh list
    } catch (err) {
      setStatus('❌ Error: ' + err.message);
    }
  }

  return (
    <div style={{ maxWidth: 500, margin: 'auto', padding: 20 }}>
      <form onSubmit={submitRating}>
        <label>
          Rating (1–5):{" "}
          <input
            type="number"
            min="1"
            max="5"
            value={score}
            onChange={(e) => setScore(Number(e.target.value))}
          />
        </label>
        <br /><br />
        <label>
          Comment:{" "}
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </label>
        <br /><br />
        <button type="submit">Submit</button>
      </form>
      <p>{status}</p>

      <hr />

      <h3>Recent Ratings</h3>
      {ratings.length === 0 ? (
        <p>No ratings yet.</p>
      ) : (
        <ul>
          {ratings.map((r) => (
            <li key={r.id}>
              ⭐ {r.score}/5 — {r.comment}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
