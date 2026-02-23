import { useState } from "react";
import axios from "axios";
import { addUser } from "../utils/userSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constants";
import { IoMdEyeOff } from "react-icons/io";
import { IoEye } from "react-icons/io5";
const Login = () => {
  const [emailId, setEmailId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLoginForm, setIsLoginForm] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLogin = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/login",
        {
          emailId,
          password,
        },
        { withCredentials: true },
      );
      dispatch(addUser(res.data));
      return navigate("/");
    } catch (err) {
      setError(err.message);
      console.error(err);
    }
  };
  const handleSignUp = async () => {
    try {
      const res = await axios.post(
        BASE_URL + "/signup",
        { firstName, lastName, emailId, password },
        { withCredentials: true },
      );
      dispatch(addUser(res.data.data));
      return navigate("/profile");
    } catch (err) {
      setError(err?.response?.data || "Something went wrong");
    }
  };
  return (
    <div className=" w-screen flex items-center justify-center p-20">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
        <legend className="fieldset-legend">
          {isLoginForm ? "Login" : "Sign-Up"}
        </legend>
        {!isLoginForm && (
          <>
            <label className="label">First Name</label>
            <input
              type="text"
              value={firstName}
              className="input"
              placeholder="Your first Name"
              onChange={(e) => setFirstName(e.target.value)}
            />
            <label className="label">Last Name</label>
            <input
              type="text"
              value={lastName}
              className="input"
              placeholder="Your Last Name"
              onChange={(e) => setLastName(e.target.value)}
            />
          </>
        )}
        <label className="label">Email</label>
        <input
          type="email"
          value={emailId}
          className="input"
          placeholder="Email"
          onChange={(e) => setEmailId(e.target.value)}
        />
        <div className="relative">
          <label className="label">Password</label>

          <input
            type={showPassword ? "text" : "password"}
            value={password}
            className="input pr-12 w-full"
            placeholder="Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3 top-[30px] text-xl opacity-70 hover:opacity-100"
          >
            {showPassword ? <IoMdEyeOff /> : <IoEye />}
          </button>
        </div>
        {error && <p className="text-red-500">Invalid Credentials</p>}
        <button
          className="btn btn-neutral mt-4"
          onClick={isLoginForm ? handleLogin : handleSignUp}
        >
          {isLoginForm ? "Login" : "Sign-up"}
        </button>
        <p
          className="text-center text-sm mt-4"
          onClick={() => setIsLoginForm((value) => !value)}
        >
          {isLoginForm ? (
            <>
              New user?{" "}
              <span className="text-pink-500  font-semibold cursor-pointer hover:text-red-600 hover: transition">
                Sign up here ✨
              </span>
            </>
          ) : (
            <>
              Existing user?{" "}
              <span className="text-rose-500 font-semibold cursor-pointer hover:text-pink-600 hover: transition">
                Login here 🔐
              </span>
            </>
          )}
        </p>
      </fieldset>
    </div>
  );
};
export default Login;
