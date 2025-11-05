import React from 'react'

function ChildParent({display, name, disp2}) {
    // const name = "steve"
  return (
    <>
        <div>ChildParent</div>
        <button onClick={() => {
            return display(name)
        }}>display ko calll karo </button>

        <button onClick={() => {
            return disp2()
        }}>display 2  </button>


    </>
  )
}

export default ChildParent