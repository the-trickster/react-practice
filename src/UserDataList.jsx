import React from 'react'
import { NavLink, useParams } from 'react-router'

function UserDataList() {
    const userDataParams = useParams()
    console.log(userDataParams);
  return (
    <>
    <div>UserDataList: user id is {userDataParams.id}</div>
    <br/>
    <br/>
    { userDataParams?.name ? (<h4>user name is {userDataParams.name}</h4>) : null}
    <br/>
    <br/>
    <NavLink to="/userdata">Go back to user data</NavLink>
    </>
  )
}

export default UserDataList