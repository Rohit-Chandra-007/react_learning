import { useState, useEffect } from "react";

function Clock() {
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    console.log("⏰ Clock mounted");

    // Start a timer
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    // Cleanup when unmounting
    return () => {
      clearInterval(timer);
      console.log("🛑 Clock unmounted");
    };
  }, []); // runs only once

  return <h2>{time}</h2>;
}

export default Clock;
