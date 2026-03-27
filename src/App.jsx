import { useState, useMemo } from 'react';
import './App.css';
import { processData } from './Questions/logic';

function App() {
  const [numInput, setNumInput] = useState("1, 2, 2, 4, 5");
  const [text, setText] = useState("hi");

  const numbersArray = useMemo(() => {
    return numInput.split(',')
      .map(part => part.trim())
      .filter(part => part !== "")
      .map(num => parseInt(num, 10))
      .filter(num => !isNaN(num));
  }, [numInput]);

  const results = processData(numbersArray, text);

  const labels = {
    unique: "Unique Numbers",
    reversed: "Reversed String",
    evens: "Even Numbers",
    largest: "Largest Number",
    vowels: "Vowels Count",
    capitalized: "Capitalized First Letter",
    noFalsy: "Removed Falsy Values",
    sum: "Array Sum",
    missing: "Find Missing Number"
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <h1>Questions</h1>
      </header>

      <div className="main-layout">
        <aside className="input-panel">
          <h2>Configuration</h2>
          <div className="input-group">
            <label>Numbers</label>
            <input
              type="text"
              className="styled-input"
              value={numInput}
              onChange={(e) => setNumInput(e.target.value)}
              placeholder="e.g. 1, 2, 3"
            />
          </div>
          <div className="input-group">
            <label>String</label>
            <input
              type="text"
              className="styled-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="e.g. hello"
            />
          </div>
        </aside>

        <main className="results-panel">
          <h2>Analysis</h2>
          <div className="results-grid">
            {Object.entries(results).map(([key, value], index) => (
              <div key={key} className={`result-card result-color-${index}`}>
                <span className="result-label">{labels[key] || key}</span>
                <div className="result-value">
                  {Array.isArray(value) 
                    ? (value.length > 0 ? value.join(', ') : 'Empty') 
                    : String(value)}
                </div>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;