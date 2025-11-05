// import React from 'react'

// function UserRef({passForwardRef}) {
//   return (
//     <>
//     <div>UserRef</div>
//           <input type='text' ref={passForwardRef} />
//      </>
//   )
// }

// export default UserRef


import React, { forwardRef } from 'react'

function UserRef(props,ref) {
  return (
    <>
        <div>UserRef</div>
  <input type='text' ref={ref} />

    </>
  )
}

export default forwardRef(UserRef)