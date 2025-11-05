import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [counter, setCounter] = useState(0);

  // Use state hook handles the state and whenever the state updates the component re-renders. 
  const [showText, setShowText] = useState(true);

  const [userInput, setUserInput] = useState('');
  const [userInputClick, setUserInputClick] = useState('')
  const [isUserInputClicked, setIsUserInputClicked] = useState(false)

  const [userDetails, setUserDetails] = useState({
    name: "John Doe",
    age: 20
  })
  function handleCounter(sign) {
    switch (sign) {
      case "+":
        setCounter(counter+1)
        break;
      case "-":
        if (counter>0) {
          setCounter(counter-1)
        } else {
          setCounter(0)
        }
        break;
      default:
        console.log("default case")
        break;
    }
  }

  function handleHideSHowText() {
    setShowText(!showText)
  }

  function handleUserInput(e) {
      setUserInput(e.target.value)
  }

  function handleUserInputClick(e) {
    setUserInputClick(e.target.value)
  }

  return (
    <>
      <h2>Use state hook.</h2><br/>
      <h3>Example 1: Increment and Decrement the counter.</h3>
      <br/>
      <button onClick={() => handleCounter("+")}>Increment</button><br/><br/>
      {counter}<br/><br/>
      <button onClick={() => handleCounter("-")}>Decrement</button><br/><br/>

      <h3>Example 2: Hide and show the text using state.</h3>
      
      <br/>
      <button onClick={handleHideSHowText}>Hide/Show Text</button>
      <br/>
      {showText ? "Hi, I'm Visible!" : ""}
      <br/><br/>
       <h3>Example 3: Handle user input using use state, directly show message.</h3><br/>
       <input type='text' onChange={handleUserInput} placeholder='Enter name' /><br/><br/>
       {userInput}<br/>
      <h3>Example 4: Handle user input using use state on a button click</h3><br/>
       <input type='text' onChange={handleUserInputClick} placeholder='Enter name' /><br/><br/>
       <button onClick={() => setIsUserInputClicked(!isUserInputClicked)}>Click to hide or show the text message entered by user</button>
       <br/><br/>
       {isUserInputClicked ? userInputClick : ""}
        <br/><br/>
          <h3>Example 4: Handle/ update object data using use state on a button click</h3><br/><br/>
          <h4>User details are: Name is {userDetails.name} and age is {userDetails.age}</h4>
          <br /><br/>
          <button onClick={() => setUserDetails({...userDetails, age: userDetails.age+1})}>Update user object data</button>
    </>
  )
}

export default App
