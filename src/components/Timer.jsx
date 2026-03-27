import { useState, useEffect } from "react";

function Timer() {
  const [time, setTime] = useState(1500);
  const [running, setRunning] = useState(false);
  const [sessions, setSessions] = useState(
    localStorage.getItem("sessions") || 0
  );

  useEffect(() => {
    if (running && time > 0) {
      const interval = setInterval(() => {
        setTime(time - 1);
      }, 1000);
      return () => clearInterval(interval);
    }

    if (time === 0) {
      const newSessions = Number(sessions) + 1;
      setSessions(newSessions);
      localStorage.setItem("sessions", newSessions);
      setTime(1500);
      setRunning(false);
    }
  }, [running, time]);

  const progress = ((1500 - time) / 1500) * 100;

  return (
    <div>
      <h2>
        {Math.floor(time / 60)}:{time % 60}
      </h2>

      <button onClick={() => setRunning(true)}>Start</button>

      <div style={{ width: "100%", background: "#333", height: "10px" }}>
        <div
          style={{
            width: `${progress}%`,
            background: "lime",
            height: "10px",
          }}
        ></div>
      </div>

      <h3>Sessions Completed: {sessions}</h3>
    </div>
  );
}

export default Timer;