import React from 'react'

function UserDefaultProps({name="John Doe", age="20"}) {
  return (
    <div>User Default Props

            <br/>
            
        User name is {name} and user age is {age}
    </div>
  )
}

export default UserDefaultProps