import React from 'react'

function UserSayHello({handleUserMessageClick}) {
  return (
    <div>UserSayHello
        <br/><br/>
        
        <button onClick={handleUserMessageClick}>Click to get user message inside parent</button>


    </div>
  )
}

export default UserSayHello