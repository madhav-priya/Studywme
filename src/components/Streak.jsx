import { useState, useEffect } from "react";

function Streak() {
  const [streak, setStreak] = useState(
    localStorage.getItem("streak") || 0
  );

  useEffect(() => {
    const lastDate = localStorage.getItem("lastStudyDate");
    const today = new Date().toDateString();

    if (lastDate !== today) {
      const newStreak = Number(streak) + 1;
      setStreak(newStreak);
      localStorage.setItem("streak", newStreak);
      localStorage.setItem("lastStudyDate", today);
    }
  }, []);

  return <h3>Study Streak: {streak} days</h3>;
}

export default Streak;