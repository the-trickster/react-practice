import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [counter, setCounter] = useState(0);
  const [isNameVisible, setIsNameVisible] = useState(true);

  const [userApiData, setUserApiData] = useState();
  useEffect(() => {
    consoleDataForCounter();
  })

  // When the component is mounted at that only it's called.
  useEffect(() => {
    consoleOnce();
    // Perform API call
    fetch("https://dummyjson.com/users").then(res => res.json()).then(data => setUserApiData(data));
    
  },[])

  // Injected the state in which only the function should re-render again, on the other calls function should not re-render.
  // If we are updating the counter then in that case it'll not work.

   useEffect(() => {
    consoleOnlyOnNameChange();
  },[isNameVisible])  

  function consoleDataForCounter() {
    console.log("Run everytime when component re-renders: Consoling the data inside component");
  }

  function consoleOnce () {
    console.log("Console the data only once. !!")
  }

  function consoleOnlyOnNameChange() {
    console.log("Console only on the name change!!!")
  }

  return (
    <>
      <button onClick={() => setCounter(counter+1)} > Increment the counter </button>
      <br /><br />
      {counter}
      <br /><br />
      <button onClick={() => setIsNameVisible(!isNameVisible)} > Hide and Show the name </button>
      <br /><br />
      {isNameVisible ? "Name is visible" : ""}
      <br /><br />
      <h3>Below data is coming from API by using useEffect.</h3>
      {userApiData &&
       userApiData.users.map((user,index) => (
        <h4 key={index}>{user.firstName} &nbsp; {user.lastName}</h4>
      ))
        // console.log(userApiData)
      }
    </>
  )
}

export default App
