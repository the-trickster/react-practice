import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import SetData from './SetData';
import GetData from './GetData';

function App() {

  const [userName, setUserName] = useState('');

  return (
    <>
      <h2>Lifting the state up: If there are 2 childs with common ancestors and both child want to communicate then state can be lifted 
        towards the ancestor.
      </h2>

      <SetData setUserName={setUserName}/>

      <GetData userName={userName}/>


    </>
  )
}

export default App
