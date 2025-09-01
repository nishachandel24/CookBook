import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./LogIn.css";

function LogIn() {
  const [sparrow, setSparrow] = useState({ email: "", password: "" });
  const [parrot, setParrot] = useState({ email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false); // toggle password
  const [forgot, setForgot] = useState(false); // modal state
  const [resetEmail, setResetEmail] = useState(""); // email input for reset
  const [resetMessage, setResetMessage] = useState(""); // success/error

  const navigate = useNavigate();

  // ✅ input change handler
  const handleChange = (h) => {
    const { name, value } = h.target;
    setSparrow({ ...sparrow, [name]: value });

    if (name === "email") {
      if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(value)) {
        setParrot((p) => ({
          ...p,
          email: "Please enter a valid email (e.g., example67@gmail.com)",
        }));
      } else {
        setParrot((p) => ({ ...p, email: "" }));
      }
    }
  };

  // ✅ login submit handler
  const handleSubmit = (e) => {
    e.preventDefault();

    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (!savedUser) {
      alert("No account found. Please sign up first!");
      return;
    }

    if (sparrow.email !== savedUser.email) {
      alert("Email not found");
      return;
    }

    if (sparrow.password !== savedUser.password) {
      alert("Incorrect password");
      return;
    }

    alert("Login successful ✅");
    navigate("/Home");
  };

  // ✅ reset password handler
  const handleResetSubmit = (e) => {
    e.preventDefault();
    if (!/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(resetEmail)) {
      setResetMessage(
        "❌ Please enter a valid email its wrong. I think your mind has short term memory lose diseases"
      );
      return;
    }
    setResetMessage(
      "✅ Reset password link has been sent to your email because you leave your mind at home by mistake, i am right here."
    );
    setResetEmail("");
  };

  return (
    <div className="owl">
      <h2>Login to Your Account</h2>
      <form onSubmit={handleSubmit} id="falcon">
        <div className="hawk">
          <label>Email</label>
          <input
            type="text"
            name="email"
            placeholder="Enter email"
            value={sparrow.email}
            onChange={handleChange}
            required
          />
          {parrot.email && <p className="eagle">{parrot.email}</p>}
        </div>

        <div className="hawk password-container">
          <label>Password</label>
          <div className="password-wrapper">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Enter your password"
              value={sparrow.password}
              onChange={handleChange}
              required
            />
            <span
              className="toggle-icon"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? (
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQuuSKxQJR0WVeIcojTfXtjd8VJ4-LtJpebFWJoc01cH0B1lh2GIginvgjmqU1DkpJdCyU&usqp=CAU"
                  alt="Hide"
                  width="20"
                />
              ) : (
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQr7AB2sJ6ecBBk8auP2YHys_7Wqt4WWVdbZw&s"
                  alt="Show"
                  width="20"
                />
              )}
            </span>
          </div>
          {parrot.password && <p className="eagle">{parrot.password}</p>}
        </div>

        <div className="hawk">
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <a href="#" onClick={() => setForgot(true)}>
            Forgot Password?
          </a>
        </div>

        <button type="submit" className="eagle">
          Login
        </button>
        <p className="pigeon">
          Don’t have an account? <a href="#">Sign Up</a>
        </p>
      </form>

      {forgot && (
        <div className="reset-modal">
          <div className="reset-box">
            <h3>Reset Password</h3>
            <form onSubmit={handleResetSubmit}>
              <input
                type="text"
                placeholder="Enter your email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                required
              />
              <button type="submit">Send Reset Link</button>
              {resetMessage && <p className="success">{resetMessage}</p>}
            </form>
            <button className="close-btn" onClick={() => setForgot(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default LogIn;
