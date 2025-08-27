import React from 'react';
import Box from "./components/Box.jsx";

const App = () => {
  return <main className="App">
    <Box>
      <h1>Hello, World</h1>
      <p>In this way i am passing children as props</p>
    </Box>
    <Box>
      <h1>Hello, World</h1>
      <p>In this way i am passing children as props</p>
    </Box>
    <Box><h1>Hello, World</h1>
      <p>In this way i am passing children as props</p>
    </Box>
  </main>;
}


export default App;