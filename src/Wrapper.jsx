import React from 'react'

function Wrapper({children, name, colorName}) {
  return (
    <>
    <div style={{color:"red"}}> 
     Children:   {children}
    </div>
    <hr/>
    <div style={{color:colorName}}> 
       Username: {name}
    </div>
    </>
  )
}

export default Wrapper