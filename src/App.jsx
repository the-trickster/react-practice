import { useState, useTransition } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  
  const [count, setCount] = useState(0);
  const [pending, transitionFunction] = useTransition()
  function handleOnClick() {
    transitionFunction(() =>{
      for (let i=0;i<=10000;i++) {
        setCount((prev)=> prev+1)
      }
    })
  }
  return (
    <>
      Counter: {count} <br /><br />
      <button onClick={handleOnClick}>Increment</button><br /><br />
      {pending && <>
      <h4>Data is loading....</h4>
      </>}
    </>
  )
}

export default App
