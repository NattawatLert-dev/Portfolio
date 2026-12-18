import { useState } from 'react'
import Orb from './components/Orb'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Hello world!</h1>
    <Orb/>
    </>
  )
}

export default App
