import {useState} from "react";
import Clock from "./components/Clock.jsx";
import Counter from "./components/Counter.jsx";

function App() {
  const [showClock, setShowClock] = useState(true);

  return (
    <div style={{textAlign: "center", marginTop: "50px"}}>
      <h1>useEffect Lifecycle Demo</h1>

      {/* Toggle clock to test mount/unmount */}
      <button onClick={() => setShowClock(!showClock)}>
        {showClock ? "Hide Clock" : "Show Clock"}
      </button>

      {showClock && <Clock/>}

      <hr/>
      <Counter/>
    </div>
  );
}

export default App;
