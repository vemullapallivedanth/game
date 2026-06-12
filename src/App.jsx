import { useState } from 'react'
import './App.css'
import CaseSelector from './components/CaseSelector'
import CaseDetail from './components/CaseDetail'
import { cases } from './data/cases'

function App() {
  const [selectedCase, setSelectedCase] = useState(null)
  const [solvedCases, setSolvedCases] = useState([])

  const handleSelectCase = (caseItem) => {
    setSelectedCase(caseItem)
  }

  const handleBack = () => {
    setSelectedCase(null)
  }

  const handleSolvCase = (caseId) => {
    setSolvedCases([...solvedCases, caseId])
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>🔍 AI Detective Agency</h1>
        <p className="tagline">Solve mysteries with advanced detective logic</p>
        {solvedCases.length > 0 && (
          <div className="stats">
            <span>Cases Solved: {solvedCases.length}/{cases.length}</span>
          </div>
        )}
      </header>

      <main className="app-main">
        {!selectedCase ? (
          <CaseSelector onSelectCase={handleSelectCase} cases={cases} />
        ) : (
          <CaseDetail caseItem={selectedCase} onBack={handleBack} />
        )}
      </main>

      <footer className="app-footer">
        <p>© 2024 AI Detective Agency | Powered by Advanced Logic & Investigation</p>
      </footer>
    </div>
  )
}

export default App
