import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const ref = useRef(null);
  const counterRef = useRef(0);
  const inputRef = useRef(null);

  function handleInputVal() {
      ref.current.focus()
      ref.current.style.backgroundColor="tomato"
  }

   function handleColor() {
      ref.current.focus()
      ref.current.style.backgroundColor="white"
  }

  return (
    <>
    <h2> Focusing on the input values and change color. </h2>
      <input type="text" ref={ref} placeholder='Enter name...' />
      <br /><br />
      <button onClick={handleInputVal}>Submit</button>
      <br /><br />
      <button onClick={handleColor}>Reset Colot</button>
    <br /><br /><br />
    <h2>Counter using useRef</h2>
      <br />
      <button onClick={() => {
        counterRef.current+=1
        console.log(counterRef)
      }}>Increment</button>
      <br />
      <h3>{counterRef.current}</h3> 
      {/* We are printing ref value on UI but we will only get the initial value, ref will NOT re-render the component that's why if we 
      do console then we can see the value in console but not on the UI*/}
      <br /><br />
       <h2>Handle user input using useRef</h2>
       <input type='text' ref={inputRef} placeholder='Enter something...' />
       <br /><br />
       <button onClick={() => {
        alert("button was clicked " + inputRef.current.value)
       }}>Check for the ref.</button>
    </>
  )
}

export default App
