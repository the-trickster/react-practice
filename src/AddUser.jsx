import React from 'react'

function AddUser({setUser}) {
  return (
    <>
    <div>AddUser</div>

    <input type='text' onChange={(event) => setUser(event.target.value)} placeholder='enter name'/>
    </>
  )
}

export default AddUser