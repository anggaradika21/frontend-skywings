import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("admin");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username || !password) {
      alert("Username dan password wajib diisi!");
      return;
    }

    const user = {
      id: 1,
      name:
        role === "admin"
          ? "Administrator"
          : role === "pimpinan"
          ? "Pimpinan SIMAS"
          : "Pengguna SIMAS",
      username: username,
      role: role,
    };

    const token = "simas-demo-token";

    login(user, token);

    if (role === "admin") {
      navigate("/admin/dashboard");
    } else if (role === "pimpinan") {
      navigate("/pimpinan/dashboard");
    } else {
      navigate("/pengguna/dashboard");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <form
        onSubmit={handleSubmit}
        style={{
          width: "400px",
          padding: "35px",
          background: "white",
          borderRadius: "16px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        }}
      >
        <h1>SIMAS</h1>

        <p>
          Sistem Informasi Administrasi Surat
        </p>

        <div style={{ marginBottom: "15px" }}>
          <label>Username</label>

          <input
            type="text"
            value={username}
            onChange={(e) =>
              setUsername(e.target.value)
            }
            placeholder="Masukkan username"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "5px",
              boxSizing: "border-box",
            }}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Password</label>

          <input
            type="password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            placeholder="Masukkan password"
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "5px",
              boxSizing: "border-box",
            }}
          />
        </div>

        <div style={{ marginBottom: "20px" }}>
          <label>Login sebagai</label>

          <select
            value={role}
            onChange={(e) =>
              setRole(e.target.value)
            }
            style={{
              width: "100%",
              padding: "12px",
              marginTop: "5px",
            }}
          >
            <option value="admin">
              Admin
            </option>

            <option value="pimpinan">
              Pimpinan
            </option>

            <option value="pengguna">
              Pengguna
            </option>
          </select>
        </div>

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "13px",
            border: "none",
            borderRadius: "8px",
            background: "#3155d9",
            color: "white",
            fontSize: "16px",
            cursor: "pointer",
          }}
        >
          Masuk
        </button>
      </form>
    </div>
  );
}

export default Login;