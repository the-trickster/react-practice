import React from "react";
import useSimplePrintCustomHook from "../useSimplePrintCustomHook";

function GetSimpleCustomHook() {
  const myHook = useSimplePrintCustomHook();

  return (
    <>
      <h3>
        {" "}
        Get simple custom hook <br /> Custom Hook Title: {myHook}
      </h3>
    </>
  );
}

export default GetSimpleCustomHook;
