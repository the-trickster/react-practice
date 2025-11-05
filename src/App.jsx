import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import UserComponent from './components/UserComponent'
import UserLocationComponent from './components/UserLocationComponent'
import UserSayHello from './components/UserSayHello'
import UserChildrenProps from './components/UserChildrenProps'
import UserDefaultProps from './components/UserDefaultProps'

function App() {

  function handleUserMessageClick () {
    alert(" User is saying hello ")
  }

  return (
    <>
      <h2>Passing the props from parent to child</h2><br/><br/>
      <UserComponent name="John Doe" age="20"/>
      <h2>Destructuring the props from parent to child</h2><br/><br/>
      <UserLocationComponent name="John Doe" city="California" state="Nevada" country="USA" /><br/><br/>
      <h2>Passing the functions via props</h2><br/>
      <UserSayHello handleUserMessageClick={handleUserMessageClick}/>
      <h2>Children props</h2><br/>
      <UserChildrenProps><strong>"I'm a Children Prop"</strong></UserChildrenProps><br/><br/>
       <h2>Default props</h2><br/>
       <UserDefaultProps/><br/><br/><br/>
    </>
  )
}

export default App
