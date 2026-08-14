import React from "react";
import { useState, useEffect } from "react";
import Home from "./components/home";
import Sign from "./components/sign";
import { mysupabase } from "/supabase";

const App = () => {
  const [Email, setEmail] = useState([]);
  const [Password, setPassword] = useState([]);
      const [currentUser, setCurrentUser] = useState(null);

  async function loadfromcloud() {
    const response = await mysupabase
      .from("inputs")
      .select("*")
      .eq("email", "");

       if (response.data) {
            setTasks(response.data);
        }

  }

  return (
    <div>
      <Home />
      <Sign  refreslist={loadfromcloud} userId={currentUser?.user.id}   />
      <h2>passwords :</h2>
      <ul className="password-list">
        {Password.map((item) => (
          <li key={item.id} className="password-item">
            {item.email}
            {item.password}
          </li>
        ))}

      </ul>
    </div>
  );
};

export default App;
