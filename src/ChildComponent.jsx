import React from 'react'

function ChildComponent({handleMessageFromChild}) {

    const message = "This message is coming from the child component.";

    function setMessageForParent() {
        handleMessageFromChild(message);
    }

  return (
    <div>ChildComponent Present <br /><br />

        <button onClick={setMessageForParent}>Send Data to Parent</button>
    </div>
  )
}

export default ChildComponent