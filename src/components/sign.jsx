import React, { useState } from "react";
import { mysupabase } from "/supabase";
 
 function Sign({ refreshList, userId }) {
    const [userEmail, setuserEmail] = useState("");
    const [userPassword, setuserPassword] = useState("");
    async function addtoCloud() {
      await mysupabase
        .from("inputs")
        .insert([{ email: userEmail, password: userPassword }]);
      setuserEmail("");
      setuserPassword("");
    }

    return (
      <div className="sign">
        <form action="sumbmit">
          <h3>Email</h3>
          <input
            onChange={(event) => setuserEmail(event.target.value)}
            value={userEmail}
            type="text"
            placeholder="Enter your Email"
          />
          <h3>Password</h3>
          <input
            onChange={(event) => setuserPassword(event.target.value)}
            value={userPassword}
            type="text"
            placeholder="Enter your password "
          />
        </form>
        <button onClick={addtoCloud} className="save-btn">
          sumbit
        </button>
      </div>
    );
  }

export default Sign;
