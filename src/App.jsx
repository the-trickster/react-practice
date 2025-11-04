import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const name = "John Doe"
  const email = "JohnDoe@example.com";
  return (
    <>
          <h2>Details <br/>The name of the user is {name}, and email is {email}</h2>
    </>
  )
}

export default App
