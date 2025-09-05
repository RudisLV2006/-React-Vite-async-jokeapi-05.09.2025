// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)
//   const [texts, setTexts] = useState([])


//   const handleAddText = () => {
//     // Add a new text to the list
//     setTexts(prev => [...prev, `New text #${prev.length + 1}`]);
//   }

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//       <button onClick={handleAddText}>
//         Add Text
//       </button>

//       <div style={{ marginTop: '1rem' }}>
//         {texts.map((text, index) => (
//           <p key={index}>{text}</p>
//         ))}
//       </div>
//     </>
    
//   )
// }

// export default App


import React from "react";
import Joke from "./components/Joke";

function App() {
  return (
    <div>
      <h1>Random Joke</h1>
      <Joke />
    </div>
  );
}

export default App;
