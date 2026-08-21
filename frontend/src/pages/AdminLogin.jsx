import { useState } from "react";
import { Navigate, useNavigate } from "react-router";

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/admin/login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message ||
            "Invalid username or password"
        );
      }

      localStorage.setItem(
        "sbj-admin",
        "true"
      );

      navigate("/admin/orders");
    } catch (error) {
      console.error(error);
      setError(
        error.message ||
          "Unable to login."
      );
    } finally {
      setLoading(false);
    }
  };

  if (
    localStorage.getItem("sbj-admin") ===
    "true"
  ) {
    return (
      <Navigate
        to="/admin/orders"
        replace
      />
    );
  }

  return (
    <section className="min-h-screen bg-[#FBF6F4] flex items-center justify-center px-5">

      <form
        onSubmit={handleLogin}
        className="w-full max-w-md bg-white rounded-3xl border border-[#eee4e1] p-8"
      >

        <p className="text-center uppercase tracking-[0.25em] text-sm text-[#A08078]">
          SBJ Admin
        </p>

        <h1 className="mt-3 text-4xl text-center font-serif text-[#5D4843]">
          Admin Login
        </h1>

        <div className="mt-8 space-y-4">

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            required
            className="w-full border border-[#e7dcd9] rounded-xl px-4 py-3 outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
            className="w-full border border-[#e7dcd9] rounded-xl px-4 py-3 outline-none"
          />

        </div>

        {error && (
          <p className="mt-4 text-red-500 text-sm">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full bg-[#8C6F68] text-white py-3.5 rounded-full disabled:opacity-50"
        >
          {loading
            ? "Logging in..."
            : "Login"}
        </button>

      </form>

    </section>
  );
}

export default AdminLogin;