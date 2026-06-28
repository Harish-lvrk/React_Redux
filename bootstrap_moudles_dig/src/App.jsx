import React from "react";

import RenderList from "./components/RenderList";

import Heading from "./components/Heading";

import "./App.css"

const items = ["Cras justo odio", "Dapibus ac facilisis in", "Morbi leo risus", "Porta ac consectetur ac", "Vestibulum at eros"]



function App() {
  return (
    <React.Fragment>
      <Heading />
      <RenderList items={items} />
    </React.Fragment>
  );
}

export default App