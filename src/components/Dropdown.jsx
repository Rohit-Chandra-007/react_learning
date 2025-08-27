// Dropdown.jsx
import ReactDOM from "react-dom";

const Dropdown = ({ children }) => {
  return ReactDOM.createPortal(
    <div style={{
      position: "absolute",
      top: "60px",
      right: "20px",
      border: "1px solid gray",
      background: "white",
      padding: "10px"
    }}>
      {children}
    </div>,
    document.getElementById("portal-root")
  );
};

export default Dropdown;
