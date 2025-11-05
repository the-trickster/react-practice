import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import GetSimpleCustomHook from "./components/GetSimpleCustomHook";
import useWindowWidth from "./useWindowWidth";

function App() {
  const width = useWindowWidth();

  return (
    <>
      <GetSimpleCustomHook />

      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <h2>📱 Custom Hook Example</h2>
        <h3>Window Width: {width}px</h3>
        <p>Try resizing your browser window!</p>
      </div>
    </>
  );
}

export default App;
