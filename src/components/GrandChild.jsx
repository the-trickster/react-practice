import React, { useContext } from "react";
import { CreateContext } from "../ContextComponent";

function GrandChild() {
  const {username, auth} = useContext(CreateContext);
  return (
    <div>
      GrandChild
      <br />
      <br />
      {username} {auth} 
    </div>
  );
}

export default GrandChild;
