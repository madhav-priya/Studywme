import { useState, useEffect } from "react";

function Study() {
  const [time, setTime] = useState(1500);
  const [running, setRunning] = useState(false);
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  // Timer
  useEffect(() => {
    let timer;
    if (running && time > 0) {
      timer = setInterval(() => {
        setTime((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [running, time]);

  // Load tasks from local storage
  useEffect(() => {
    const savedTasks = JSON.parse(localStorage.getItem("tasks"));
    if (savedTasks) {
      setTasks(savedTasks);
    }
  }, []);

  // Save tasks to local storage
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  const addTask = () => {
    if (task !== "") {
      setTasks([...tasks, task]);
      setTask("");
    }
  };

  const pageStyle = {
    textAlign: "center",
    marginTop: "50px",
    backgroundColor: darkMode ? "#121212" : "#ffffff",
    color: darkMode ? "white" : "black",
    minHeight: "100vh",
    paddingTop: "30px",
  };

  return (
    <div style={pageStyle}>
      <h1>Study With Me</h1>

      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Dark Mode
      </button>

      <h2>
        {minutes}:{seconds < 10 ? "0" : ""}
        {seconds}
      </h2>

      <button onClick={() => setRunning(true)}>Start</button>
      <button onClick={() => setRunning(false)}>Pause</button>
      <button onClick={() => setTime(1500)}>Reset</button>

      <h3>To Do List</h3>
      <input
        value={task}
        onChange={(e) => setTask(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={addTask}>Add</button>

      <ul>
        {tasks.map((t, index) => (
          <li key={index}>{t}</li>
        ))}
      </ul>
    </div>
  );
}

export default Study;