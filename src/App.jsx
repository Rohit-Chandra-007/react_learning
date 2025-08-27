import React from "react";
import ValidPassword from "./components/ValidPassword.jsx";
import InValidPassword from "./components/InvalidPassword.jsx";

const Password = ({passwordText}) => {
  if (passwordText < 8) {
    return <InValidPassword/>;
  }
  return <ValidPassword/>;
};

const App = () => {
  return (
    <main className="App">
      <Password passwordText={"nsjndjsndjsndjndjsnd"}/>
    </main>
  );
};


export default App;
