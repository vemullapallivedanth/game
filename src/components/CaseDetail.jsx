import { useState } from 'react';

export default function CaseDetail({ caseItem, onBack }) {
  const [revealedClues, setRevealedClues] = useState([]);
  const [solution, setSolution] = useState('');
  const [feedback, setFeedback] = useState('');
  const [showSolution, setShowSolution] = useState(false);

  const handleRevealClue = (index) => {
    if (!revealedClues.includes(index)) {
      setRevealedClues([...revealedClues, index]);
    }
  };

  const handleSubmitSolution = () => {
    if (solution.toLowerCase() === caseItem.culprit.toLowerCase()) {
      setFeedback('🎉 Correct! You solved the case!');
      setShowSolution(true);
    } else {
      setFeedback('❌ Incorrect. Try again or reveal more clues.');
    }
  };

  return (
    <div className="case-detail">
      <button className="back-btn" onClick={onBack}>← Back to Cases</button>
      
      <div className="case-header">
        <h1>{caseItem.title}</h1>
        <p className="case-date">Case File: {caseItem.caseDate}</p>
      </div>

      <div className="case-content">
        <div className="scenario">
          <h2>📋 Scenario</h2>
          <p>{caseItem.scenario}</p>
        </div>

        <div className="clues-section">
          <h2>🔎 Clues ({revealedClues.length}/{caseItem.clues.length})</h2>
          <div className="clues-list">
            {caseItem.clues.map((clue, index) => (
              <div key={index} className="clue-item">
                <button 
                  className="reveal-btn"
                  onClick={() => handleRevealClue(index)}
                  disabled={revealedClues.includes(index)}
                >
                  {revealedClues.includes(index) ? '✓ Revealed' : 'Reveal Clue'}
                </button>
                {revealedClues.includes(index) && (
                  <div className="clue-content">
                    <strong>Clue {index + 1}:</strong> {clue}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="suspects-section">
          <h2>👥 Suspects</h2>
          <div className="suspects-list">
            {caseItem.suspects.map((suspect, index) => (
              <div key={index} className="suspect-card">
                <h3>{suspect.name}</h3>
                <p><strong>Motive:</strong> {suspect.motive}</p>
                <p><strong>Alibi:</strong> {suspect.alibi}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="solution-section">
          <h2>🎯 Who is the Culprit?</h2>
          <input 
            type="text" 
            placeholder="Enter suspect name..."
            value={solution}
            onChange={(e) => setSolution(e.target.value)}
            className="solution-input"
          />
          <button onClick={handleSubmitSolution} className="submit-btn">Submit Solution</button>
          
          {feedback && <div className="feedback">{feedback}</div>}
          
          {showSolution && (
            <div className="solution-reveal">
              <h3>✨ The Truth:</h3>
              <p>{caseItem.solution}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
