export default function CaseSelector({ onSelectCase, cases }) {
  return (
    <div className="case-selector">
      <h2>🔍 Select a Mystery Case</h2>
      <div className="cases-grid">
        {cases.map((caseItem) => (
          <div key={caseItem.id} className="case-card" onClick={() => onSelectCase(caseItem)}>
            <h3>{caseItem.title}</h3>
            <p className="difficulty">Difficulty: {caseItem.difficulty}</p>
            <p className="description">{caseItem.description}</p>
            <span className="clue-count">🔎 {caseItem.clues.length} clues</span>
          </div>
        ))}
      </div>
    </div>
  );
}
