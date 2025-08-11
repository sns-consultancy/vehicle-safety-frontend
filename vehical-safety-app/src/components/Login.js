import React, { useState } from "react";
export default function Login({ onLogin }) {
  const [user, setUser] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onLogin(user.trim());
      }}
    >
      <input
        value={user}
        onChange={(e) => setUser(e.target.value)}
        placeholder="Username"
      />
      <button type="submit">Login</button>
    </form>
  );
}
