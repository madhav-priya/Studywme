import "./App.css";
import Timer from "./components/Timer";
import Todo from "./components/Todo";
import DarkMode from "./components/DarkMode";
import Quotes from "./components/Quotes";
import MusicPlayer from "./components/MusicPlayer";
import Login from "./components/Login";
import Leaderboard from "./components/Leaderboard";
import Streak from "./components/Streak";

function App() {
  return (
    <div className="app">
      <h1>Study With Me</h1>

      <div className="card"><Login /></div>
      <div className="card"><DarkMode /></div>
      <div className="card"><Timer /></div>
      <div className="card"><Todo /></div>
      <div className="card"><Quotes /></div>
      <div className="card"><MusicPlayer /></div>
      <div className="card"><Leaderboard /></div>
      <div className="card"><Streak /></div>
    </div>
  );
}

export default App;