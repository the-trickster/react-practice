import { useId, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  

  return (
    <>
        <UserIdComponent />
        <UserIdComponent />
        <UserIdComponent />
        <UserIdComponent />
        <UserIdComponent />
        <UserIdComponent />
    </>
  )
}

export default App


export function UserIdComponent() {
  const id = useId();

  return (
    <>
        <input id={id + "_firstName"} type="text" placeholder='Enter first name'/>
        {console.log(id + "_firstName")}
        <br /><br />
        <input id={id + "_lastName"} type="text" placeholder='Enter last name'/>
        {console.log(id + "_lastName")}

        {console.log("--------")}
        <br /><br />
        <b>-----------</b>
        <br /><br />

    </>
  );
}
