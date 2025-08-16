import React, { useState } from "react";
import axios from "axios";

export default function About() {
  const [staate, storee] = useState([]);
  function fetchUsers() {
    axios.get("http://localhost:4000/users").then((res) => storee(res.data));
  }
  return (
    <div>
      <button onClick={fetchUsers}>users</button>
      {staate.map((item) => (
        <p key={item.id}>{item.name}</p>
      ))}
    </div>
  );
}
