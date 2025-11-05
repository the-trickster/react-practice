import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [userDetails, setUserDetails] = useState({
    username:"john",
    firstName:"John",
    lastName:"Doe",
    age:20,
    country:"USA"
  })

  const [colors, setColors] = useState([
    "Black",
    "White",
    "Red",
    "Green",
    "Blue",
    "Orange"
  ])

  const [nestedObject, setNestedObject] = useState({
    username:"john",
    firstName:"John",
    lastName:"Doe",
    age:20,
    address: {
      city:"Cali",
      state:"Nev",
      country:"USA"
    }
  })

  // update the object using the rest operator. 
  
  return (
    <>
        <h2>User Details: {userDetails.username}, {userDetails.firstName} {userDetails.lastName} {userDetails.age} {userDetails.country}</h2>
        <br /><br />
        <button onClick={() => {
          setUserDetails({...userDetails, age: userDetails.age+5})
        }}>Update Object </button>
        <br /><br /><br /><br />
        <h2>Color Details: {colors.join(",")}</h2>
        <br /><br />
        <button onClick={() => {
          setColors([...colors, "SkyBlue", "Ocean"])
        }}>Update Array </button>
        <br /><br /> <br /><br />
        <h2>Nested User Details: {nestedObject.username}, {nestedObject.firstName} {nestedObject.lastName} {nestedObject.age} {nestedObject.address.city} {nestedObject.address.state} {nestedObject.address.country}
        </h2>
        <br /><br />
        <button onClick={() => {
          setNestedObject({...nestedObject, age: nestedObject.age+5, address :{...nestedObject.address, city: "North Carolina", state: "Carolina", country: "US"}})
        }}>Update Nested Object </button>
    </>
  )
}

export default App
