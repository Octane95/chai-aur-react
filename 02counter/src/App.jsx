import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  let [counter, setCounter] = useState(15);

  const increaseValue = () => {
    setCounter(counter => (counter < 20 ? counter + 1 : counter));
  }

  const decreaseValue = () => {
    setCounter(counter => (counter > 0 ? counter - 1 : counter));
  }
  

  return (
    <>
      <h1>chai aur counter</h1>
      <h1>{counter}</h1>
      <button onClick={increaseValue}>Increase Counter {counter}</button>
      <br />
      <button onClick={decreaseValue}>Decrease Counter {counter}</button>
    </>
  )
}

export default App
