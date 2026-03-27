function Leaderboard() {
  const leaderboard =
    JSON.parse(localStorage.getItem("leaderboard")) || [];

  return (
    <div>
      <h3>Leaderboard</h3>
      {leaderboard.map((p, index) => (
        <p key={index}>
          {p.user} - {p.sessions}
        </p>
      ))}
    </div>
  );
}

export default Leaderboard;