import { useAuth } from "../../context/AuthContext";

function Dashboard() {
  const {
    user,
    logout,
  } = useAuth();

  return (
    <div style={{ padding: "40px" }}>

      <h1>
        Dashboard Pengguna
      </h1>

      <p>
        Selamat datang, {user?.name}
      </p>

      <p>
        Role: {user?.role}
      </p>

      <button
        onClick={logout}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Logout
      </button>

    </div>
  );
}

export default Dashboard;