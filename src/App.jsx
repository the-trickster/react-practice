import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ChildComponent from './ChildComponent';

function App() {
  const [childMessage, setChildMessage] = useState();

  function handleMessageFromChild(data) {
    setChildMessage(data);
  }


  return (
    <>
        <ChildComponent handleMessageFromChild={handleMessageFromChild}/>
        
        <br /><br />
        {childMessage && childMessage}
    </>
  )
}

export default App
