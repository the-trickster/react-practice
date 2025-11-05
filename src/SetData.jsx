import React from 'react'

function SetData({setUserName}) {
  return (
    <div>SetData
        <br /><br />
        <input type="text" onChange={(e) => setUserName(e.target.value)} placeholder='Enter user name'/>
    </div>
  )
}

export default SetData