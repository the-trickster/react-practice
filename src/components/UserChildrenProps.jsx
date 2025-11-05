import React from 'react'

function UserChildrenProps({children}) {
  return (
    <div>UserChildrenProps
        <br/>
        This props are coming from {children} props.

    </div>
  )
}

export default UserChildrenProps