import React from "react";

import "./App.css";
import Accordion from "./components/FAQ";
import GetInTouch from "./components/GetInTouch";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Accordion />
      <GetInTouch />
      <Footer />
    </>
  );
}

export default App;
