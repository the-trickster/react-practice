import React from 'react'
import { Container, Nav, Navbar } from 'react-bootstrap'
import { Link, NavLink } from 'react-router'

function NavBar() {
  return (
    <div style={{display: 'flex',justifyContent: 'space-evenly', backgroundColor:'#e7ecb5ff'}}>NavBar
      <br/>
      <br/>

       
     <div ></div>
     <br/>
     <br/>
     <br/>
      
      <NavLink to="/"> Home </NavLink>
      <br/>
     <br/>
     <br/>
     <br/>
     <NavLink to="/apilist">User API List </NavLink>
     <br/>
     <br/>
     <br/>
     <NavLink to="/api">Add User API List </NavLink>
     <br/>
    
      <br/>
      <NavLink to="/user/about"> About </NavLink>
      <br/>

      <NavLink to="/school"> School </NavLink>
      <br/>
      <br/>
      <br/>

<NavLink to="/userdata"> User Data </NavLink>
      <br/>
      <br/>
      <br/>
      <NavLink to="/context"> Context API </NavLink>
{/* <NavLink to="/edituser">Edit User</NavLink> */}
    </div>
  )
}

export default NavBar