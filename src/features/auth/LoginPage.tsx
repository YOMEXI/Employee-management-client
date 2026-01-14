import { useState } from "react";
import "./LoginPage.css";
import login from "./../../assets/login.svg";
import { useForm } from "react-hook-form";

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onTouched",
    defaultValues: {
      email: "",
      password: "",
      keepLoggedIn: false,
    },
  });

  const [keepLoggedIn, setKeepLoggedIn] = useState(false);

  const onSubmit = (data: any) => {
    console.log("Form Data:", data);
    // Perform your login API call here
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          <div className="form-side">
            <div className="logo">
              <span className="logo-icon">📄</span>
              <span className="logo-text">EMS</span>
            </div>

            <h1 className="title">Welcome Back</h1>

            <button className="google-btn">
              <span className="google-icon">G</span>
              Log in with Google
              <span className="arrow">→</span>
            </button>

            <div className="divider">
              <span>Or Login with Email</span>
            </div>

            <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
              <div className="form-group">
                <label htmlFor="email">Email</label>
                <input
                  type="text"
                  id="email"
                  placeholder="Type your email"
                  required
                  className={errors.email ? "input-error" : ""}
                  {...register("email", {
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address",
                    },
                  })}
                />
                {errors.email && (
                  <span className="error-text">{errors.email.message}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  placeholder="Password"
                  required
                  className={errors.password ? "input-error" : ""}
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "Password must be at least 6 characters",
                    },
                  })}
                />
                {errors.password && (
                  <span className="error-text">{errors.password.message}</span>
                )}
              </div>

              <div className="form-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={keepLoggedIn}
                    {...register("keepLoggedIn")}
                  />
                  <span>Keep me logged in</span>
                </label>

                <a href="#" className="forgot-password">
                  Forgot your password?
                </a>
              </div>

              <button type="submit" className="submit-btn">
                Login
              </button>
            </form>

            <p className="signup-link">
              Haven't signed up yet? <a href="#">Sign up</a>
            </p>
          </div>

          {/* Right - Illustration */}
          <div className="illustration-side">
            <img src={login} alt="Logo" className="full-size-svg" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
