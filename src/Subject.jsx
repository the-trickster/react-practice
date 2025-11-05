import React, { useContext } from 'react'
import { SubjectContext } from './ContextData'

function Subject() {

    let data = useContext(SubjectContext)
  return (
    <div style={{background:"red", padding:"50px"}}>Subject
    
    <h2> Subject is : {SubjectContext}</h2>
    </div>
  )
}

export default Subject