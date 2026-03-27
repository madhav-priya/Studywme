import { useState, useEffect } from "react";

function Quotes() {
  const quotes = [
    "Study now, thank yourself later.",
    "Small progress is still progress.",
    "Focus on your goals.",
    "Discipline beats motivation.",
    "One session at a time."
  ];

  const [quote, setQuote] = useState("");

  useEffect(() => {
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(random);
  }, []);

  return <p>{quote}</p>;
}

export default Quotes;