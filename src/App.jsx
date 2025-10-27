import { useState, useEffect } from 'react'
import './App.css'

function App() {
  // Initialize count from localStorage or default to 0
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem('counter-app-count')
    return savedCount !== null ? parseInt(savedCount, 10) : 0
  })

  // Save count to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('counter-app-count', count.toString())
  }, [count])

  const handleIncrement = () => {
    setCount(prevCount => prevCount + 1)
  }

  const handleDecrement = () => {
    setCount(prevCount => prevCount - 1)
  }

  const handleReset = () => {
    setCount(0)
  }

  return (
    <div className="app">
      <div className="counter-container">
        <h1 className="title">Counter App</h1>
        <div className="counter-display">
          {count}
        </div>
        <div className="controls">
          <button 
            className="control-button decrement"
            onClick={handleDecrement}
            aria-label="Decrease count by 1"
          >
            -
          </button>
          <button 
            className="control-button reset"
            onClick={handleReset}
            aria-label="Reset count to 0"
          >
            Reset
          </button>
          <button 
            className="control-button increment"
            onClick={handleIncrement}
            aria-label="Increase count by 1"
          >
            +
          </button>
        </div>
      </div>
    </div>
  )
}

export default App