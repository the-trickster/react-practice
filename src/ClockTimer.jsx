import React from 'react'

function ClockTimer({color}) {
    let time = setInterval(() => {
                    return new Date().toLocaleTimeString();
                    // return now.toLocaleTimeString();
                }, 1000)
    
    

  return (
    <div>
        

              <h1 style={{color:color}}>{
                    time
                }</h1>

    </div>
  )
}

export default ClockTimer