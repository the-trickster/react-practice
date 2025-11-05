import React from 'react'
import { NavLink, Outlet } from 'react-router'

function School() {
  return (
    <div>
        


        <NavLink to="">Class One</NavLink> 
        <br/>
        <br/>
        <NavLink to="class2">Class Two</NavLink> 
                <br/>
        <br/>

        <NavLink to="class3">Class Three</NavLink> 
                <br/>
        <br/>
        <Outlet />
    </div>
  )
}

export default School