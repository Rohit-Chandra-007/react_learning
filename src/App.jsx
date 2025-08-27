import React, { useState } from "react";
import Tooltip from "./components/Tooltip";
import Switch from "./components/Switch";

const App = () => {
  const [show, setShow] = useState(false);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  function handleMouseEnter(e) {
    const rect = e.target.getBoundingClientRect(); // Get button position
    console.log(rect.left, rect.top, rect.right, rect.bottom);
    setPos({ x: rect.left, y: rect.top - 30 }); // show tooltip above button
    setShow(true);
  }

  function handleMouseLeave() {
    setShow(false);
  }

  return <Switch />;

  // return (
  //   <div style={{ margin: "100px" }}>
  //     <button
  //       onMouseEnter={handleMouseEnter}
  //       onMouseLeave={handleMouseLeave}
  //     >
  //       Hover me
  //     </button>

  //     {show && <Tooltip text="I’m a tooltip!" position={pos} />}
  //   </div>
  // );
};

export default App;
