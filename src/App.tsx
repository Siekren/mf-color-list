import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";
import ColorList from "./components/ColorList";

const App = () => {
  return <>
    <ColorList colorsList={[]}/>
    <ColorList colorsList={["#9987","#056345", "#974583"]}/>
  </>
}
export default App;