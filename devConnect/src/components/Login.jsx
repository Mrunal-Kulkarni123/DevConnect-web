import { useState } from "react";
import axios from "axios";
const Login = () => {
  const [emailId, setEmailId] = useState("albus.dumbledore@hogwarts.com");
  const [password, setPassword] = useState("Dumbledore@123");
  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8000/login",
        {
          emailId,
          password,
        },
        { withCredentials: true },
      );
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <div className=" w-screen flex items-center justify-center p-20">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <legend className="fieldset-legend">Login</legend>

        <label className="label">Email</label>
        <input
          type="email"
          value={emailId}
          className="input"
          placeholder="Email"
          onChange={(e) => setEmailId(e.target.value)}
        />

        <label className="label">Password</label>
        <input
          type="password"
          value={password}
          className="input"
          placeholder="Password"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="btn btn-neutral mt-4" onClick={handleLogin}>
          Login
        </button>
      </fieldset>
    </div>
  );
};
export default Login;
