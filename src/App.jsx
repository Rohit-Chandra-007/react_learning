import React from "react";
import Child from "./components/Child";
import { ThemeProvider } from "./context/Theme";
// const LocalStorage = () => {
//   const [name, setName] = useState(() => {
//     const savedName = localStorage.getItem("name");
//     return savedName ? JSON.parse(savedName) : "";
//   });

//   useEffect(() => {
//     localStorage.setItem("name", JSON.stringify(name));
//   }, [name]);

//   function eventHandler(e) {
//     setName(e.target.value);
//   }

//   function clearEventHandler() {
//     setName("");
//   }

//   return (
//     <div>
//       <h1>Name: {name}</h1>
//       <input value={name} onChange={eventHandler} />
//       <button onClick={clearEventHandler}>Clear</button>
//     </div>
//   );
// };

const App = () => {
  return (
    <ThemeProvider>
      <Child />
    </ThemeProvider>
  );
};

export default App;
