import { useState, useEffect } from "react";

function DarkMode() {
  const [dark, setDark] = useState(
    localStorage.getItem("darkMode") === "true"
  );

  useEffect(() => {
    localStorage.setItem("darkMode", dark);
    document.body.style.background = dark ? "#111" : "#fff";
    document.body.style.color = dark ? "#fff" : "#000";
  }, [dark]);

  return (
    <button onClick={() => setDark(!dark)}>
      Dark Mode
    </button>
  );
}

export default DarkMode;