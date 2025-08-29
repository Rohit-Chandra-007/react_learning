import React from "react";
import Counter from "./components/Counter.jsx";
import Cart from "./components/Cart.jsx";


const App = () => {
  return (
    // <ThemeProvider>
    //   <Child />
    // </ThemeProvider>
    <div>
      <Counter/>
      <Cart/>
    </div>
  );
};

export default App;
