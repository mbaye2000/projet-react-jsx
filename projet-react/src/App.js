import "./App.css";
import Name from "./components/layouts/Name";
import Price from "./components/layouts/Price";
import React from "react";
import Description from "./components/layouts/Description";
import Image from "./components/layouts/Image";
import "bootstrap/dist/css/bootstrap.min.css";
import CardComponent from "./components/layouts/Card";
import Greeting from "./components/layouts/Greeting";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Product Apple</h1>
      <Name />
      <Price />
      <Image />
      <Description />
      <CardComponent />
      <Greeting />
    </div>
  );
}

export default App;
