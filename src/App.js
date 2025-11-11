// client/src/App.js
import React from 'react';
import RatingWidget from './RatingWidget';

function App() {
  return (
    <div style={{ padding: 20, fontFamily: 'sans-serif' }}>
      <h2>🍽 Mess Monitor — Rate Your Meal</h2>
      <RatingWidget />
    </div>
  );
}

export default App;
