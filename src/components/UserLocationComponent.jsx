import React from 'react'

function UserLocationComponent({name, city, state, country}) {
  return (
    <div>UserLocationComponent<br/><br/>

        <br/>
        User Location Details are:<br/>
        {name} lives in {city}, {state}, {country}
    </div>
  )
}

export default UserLocationComponent