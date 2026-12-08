import { useState } from 'react'
import './App.css'

// Functions return a single return tag
function App() {
  const [count, setCount] = useState(0)

  async function buttonClick(e) {
    let response = await fetch("/count");
    let c = await response.json();

    setCount(c);
  }

  return (
    <>
      hello?

      <button onClick={buttonClick}>Click me</button>
      {count}

      <ul>
        <li> Dog </li>
        <li> Cat </li>
      </ul>
    </>
  )
}

export default App
