import React from 'react'

function UserComponent(props) {
  return (
    <div>UserComponent <br/><br/>

        User name is {props.name} and user age is {props.age}

    </div>
  )
}

export default UserComponent