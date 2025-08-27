import React from "react";
import ReactDOM from "react-dom";

const Tooltip = ({ text, position }) => {
  return ReactDOM.createPortal(
    <div style={{
      position: "absolute",
      top: position.y,
      left: position.x,
      background: "black",
      color: "white",
      padding: "5px 10px",
      borderRadius: "4px",
      fontSize: "14px"
    }}>
      {text}
    </div>,
    document.getElementById("portal-root")
  );
};

export default Tooltip;
