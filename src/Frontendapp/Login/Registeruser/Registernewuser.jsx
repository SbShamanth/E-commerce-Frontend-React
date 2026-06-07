// import { useState } from "react";
// import "../../Designs/Login.css";
// import useregister from "../../../app-ext/Hooks/useregister";

function Registeruser() {

  // const [email, setEmail] = useState("");
  // const [password, setPassword] = useState("");

  // const {triggerRegisterUser,submitregisteruser}=useregister();

  return (
    <div className="login-page">
      <div className="login-card">

        <h2 className="login-title">Register as a user here</h2>

        {/* Email */}
        <div className="input-group">
          <label>Email / Username</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter email or username"
          />
        </div>

        {/* Password */}
        <div className="input-group">
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter password"
          />
        </div>

        {/* Button */}
        <button className="login-btn">
          Signup
        </button>

      </div>
    </div>
  );
}

export default Registeruser;