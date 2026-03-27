import { useState } from "react";

function Login() {
  const [user, setUser] = useState("");

  const login = () => {
    localStorage.setItem("user", user);
    window.location.reload();
  };

  return (
    <div>
      {!localStorage.getItem("user") ? (
        <>
          <input
            placeholder="Enter name"
            onChange={(e) => setUser(e.target.value)}
          />
          <button onClick={login}>Login</button>
        </>
      ) : (
        <h3>Welcome {localStorage.getItem("user")}</h3>
      )}
    </div>
  );
}

export default Login;