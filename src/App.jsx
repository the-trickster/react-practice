import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import GrandParent from "./components/GrandParent";
import { CreateContext } from "./ContextComponent";

function App() {
  const [userData, setUserData] = useState({
    username: "john_doe",
    auth: "admin",
  });
  return (
    <>
      <CreateContext.Provider value={{username: userData.username, auth: userData.auth}}>
        App
        <GrandParent />
        <br />
        <button onClick={() => {
          setUserData({
            username: "Peter",
            auth: "super_admin"
          })
        }}>Click here to change data</button>
        <br /><br />
         <button onClick={() => {
          setUserData({
            username: "john_doe",
            auth: "admin"
          })
        }}>Reset</button>
      </CreateContext.Provider>
    </>
  );
}

export default App;



