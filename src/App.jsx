import { useState } from 'react'
import './App.css'
import UsbDemo from './UsbDemo'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="container">
        <h1>DevDash</h1>
        <p className="subtitle">A modern developer dashboard built with Vite + React</p>

        <UsbDemo />

        <div className="card">
          <button onClick={() => setCount((count) => count + 1)}>
            count is {count}
          </button>
          <p>
            Edit <code>src/App.jsx</code> and save to test HMR
          </p>
        </div>

        <div className="features">
          <h2>Features</h2>
          <ul>
            <li>⚡️ Lightning-fast development with Vite</li>
            <li>⚛️ Built with React 18</li>
            <li>🎨 Modern and responsive UI</li>
            <li>🔧 Easy to customize and extend</li>
          </ul>
        </div>
      </div>
    </>
  )
}

export default App
