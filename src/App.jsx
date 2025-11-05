import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [showName, setShowName] = useState(false);

  const fullName = `${firstName} ${lastName}`; // Here the full name is the derived state.

  const handleShowUserName = () => {
    setShowName(!showName);
  }
  return (
    <>
      <input type='text' onChange={(e) => {setFirstName(e.target.value)}} name='firstName' placeholder='Enter first name' />
      <br /><br />
      <input type="text" onChange={(e) => {setLastName(e.target.value)}} name='lastName' placeholder='Enter last name' />
      <br /><br />
      <button onClick={handleShowUserName}>Show user name</button>
      {showName && <>
      
          <h2>{fullName}</h2>
      </>}
    </>
  )
}

export default App
