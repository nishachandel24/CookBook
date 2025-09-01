import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignUp.css";

export default function SignUp() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    phone: "",
    dob: "",
    gender: "",
    password: "",
    confirmPassword: "",
    termsAccepted: false,
  });

  const [errors, setErrors] = useState({});

  // ✅ calculate age
  const getAge = (dob) => {
    const diff = Date.now() - new Date(dob).getTime();
    return Math.floor(new Date(diff).getUTCFullYear() - 1970);
  };
   
  
  // ✅ handle input
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === "checkbox" ? checked : value });
  };

  // ✅ validation
  const validate = () => {
    let errs = {};

    if (!form.username.trim()) errs.username = "Username is required";

    if (!/^\S+@\S+\.\S+$/.test(form.email))
      errs.email = "Invalid email address";

    if (!/^[6-9]\d{9}$/.test(form.phone))
      errs.phone = "Invalid phone number";

    if (!form.dob || getAge(form.dob) < 13)
      errs.dob = "You must be at least 13 years old";

    if (!form.gender) errs.gender = "Please select gender";

    if (
      !/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(form.password)
    ) {
      errs.password =
        "Password must have 8+ chars, uppercase, lowercase, number, and special char";
    }

    if (form.password !== form.confirmPassword)
      errs.confirmPassword = "Passwords do not match";

    if (!form.termsAccepted) errs.terms = "You must accept terms";

    return errs;
  };

  // ✅ submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      // save user in localStorage for login
      localStorage.setItem("user", JSON.stringify(form));
      alert("✅ Signup successful!");
      navigate("/login"); // Redirect to login page
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <div className="modal-header">
          <h2>Sign Up</h2>
        </div>

        <form onSubmit={handleSubmit} className="form-body">
          {/* Username */}
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
          />
          {errors.username && <p>{errors.username}</p>}

          {/* Email */}
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
          />
          {errors.email && <p>{errors.email}</p>}

          {/* Phone */}
          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
          />
          {errors.phone && <p>{errors.phone}</p>}

          {/* Date of Birth */}
          <input
            type="date"
            name="dob"
            value={form.dob}
            onChange={handleChange}
          />
          {errors.dob && <p>{errors.dob}</p>}

          {/* Gender */}
          <select name="gender" value={form.gender} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          {errors.gender && <p>{errors.gender}</p>}

          {/* Password */}
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
          />
          {errors.password && <p>{errors.password}</p>}

          {/* Confirm Password */}
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
          />
          {errors.confirmPassword && <p>{errors.confirmPassword}</p>}

          {/* Terms & Conditions */}
          <label>
            <input
              type="checkbox"
              name="termsAccepted"
              checked={form.termsAccepted}
              onChange={handleChange}
            />
            Accept Terms & Conditions
          </label>
          {errors.terms && <p>{errors.terms}</p>}

          {/* Submit Button */}
          <button type="submit" className="submit-btn">
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}
