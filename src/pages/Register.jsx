import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function readErrors(err) {
  if (!err.response) {
    return ["Can't reach the server. Check your connection and try again."];
  }
  const data = err.response.data;
  if (!data || typeof data !== "object") {
    return ["Something went wrong. Please try again."];
  }
  return Object.values(data).flat();
}

export default function Register() {
  const { user, loading, register } = useAuth();
  const location = useLocation();
  const from = location.state?.from || "/";

  const [form, setForm] = useState({
    first_name: "",
    last_name: "",
    username: "",
    email: "",
    password: "",
    confirm: "",
  });
  const [errors, setErrors] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  if (!loading && user) {
    return <Navigate to={from} replace />;
  }

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors([]);

    if (!form.first_name.trim() || !form.username.trim() || !form.email.trim() || !form.password) {
      setErrors(["Fill in your first name, username, email and password."]);
      return;
    }
    if (form.password !== form.confirm) {
      setErrors(["The two passwords don't match."]);
      return;
    }

    setSubmitting(true);
    try {
      await register({
        first_name: form.first_name.trim(),
        last_name: form.last_name.trim(),
        username: form.username.trim(),
        email: form.email.trim(),
        password: form.password,
      });
    } catch (err) {
      setErrors(readErrors(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-12 col-md-8 col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body p-4">
              <h1 className="h3 mb-4">Create an account</h1>

              {errors.length > 0 && (
                <div className="alert alert-danger">
                  {errors.map((message, index) => (
                    <div key={index}>{message}</div>
                  ))}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-3">
                  <div className="col-6">
                    <label className="form-label" htmlFor="first_name">
                      First name
                    </label>
                    <input
                      id="first_name"
                      className="form-control"
                      value={form.first_name}
                      onChange={update("first_name")}
                      autoComplete="given-name"
                    />
                  </div>

                  <div className="col-6">
                    <label className="form-label" htmlFor="last_name">
                      Last name
                    </label>
                    <input
                      id="last_name"
                      className="form-control"
                      value={form.last_name}
                      onChange={update("last_name")}
                      autoComplete="family-name"
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label" htmlFor="username">
                      Username
                    </label>
                    <input
                      id="username"
                      className="form-control"
                      value={form.username}
                      onChange={update("username")}
                      autoComplete="username"
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label" htmlFor="email">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="form-control"
                      value={form.email}
                      onChange={update("email")}
                      autoComplete="email"
                    />
                  </div>

                  <div className="col-12">
                    <label className="form-label" htmlFor="password">
                      Password
                    </label>
                    <input
                      id="password"
                      type="password"
                      className="form-control"
                      value={form.password}
                      onChange={update("password")}
                      autoComplete="new-password"
                    />
                    <div className="form-text">At least 8 characters, and not a common password.</div>
                  </div>

                  <div className="col-12">
                    <label className="form-label" htmlFor="confirm">
                      Confirm password
                    </label>
                    <input
                      id="confirm"
                      type="password"
                      className="form-control"
                      value={form.confirm}
                      onChange={update("confirm")}
                      autoComplete="new-password"
                    />
                  </div>
                </div>

                <button className="btn btn-primary w-100 mt-4" type="submit" disabled={submitting}>
                  {submitting ? "Creating account..." : "Create account"}
                </button>
              </form>

              <p className="text-center mt-3 mb-0">
                Already have an account? <Link to="/login" state={location.state}>Log in</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}