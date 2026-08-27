import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../context/AuthContext";

function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const menu = [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      icon: "⌂",
    },
    {
      label: "Surat Masuk",
      path: "/admin/surat",
      icon: "✉",
    },
    {
      label: "Arsip Digital",
      path: "/admin/arsip",
      icon: "▣",
    },
    {
      label: "Laporan",
      path: "/admin/laporan",
      icon: "▤",
    },
    {
      label: "Profile",
      path: "/admin/profile",
      icon: "○",
    },
    {
      label: "Tentang",
      path: "/admin/tentang",
      icon: "ⓘ",
    },
  ];

  return (
    <div className="dashboard-layout">

      {/* =========================
          SIDEBAR
      ========================= */}

      <aside className="sidebar">

        {/* LOGO */}

        <div className="sidebar-logo">

          <div className="logo-icon">
            S
          </div>

          <div>
            <h2>SIMAS</h2>

            <span>
              Sistem Informasi Administrasi Surat
            </span>
          </div>

        </div>


        {/* MENU */}

        <nav className="sidebar-menu">

          <p className="menu-title">
            MENU UTAMA
          </p>

          {menu.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive
                  ? "menu-item active"
                  : "menu-item"
              }
            >

              <span className="menu-icon">
                {item.icon}
              </span>

              <span>
                {item.label}
              </span>

            </NavLink>
          ))}

        </nav>


        {/* LOGOUT */}

        <div className="sidebar-bottom">

          <button
            className="logout-button"
            onClick={handleLogout}
          >

            <span>
              ↪
            </span>

            Keluar

          </button>

        </div>

      </aside>


      {/* =========================
          MAIN
      ========================= */}

      <main className="dashboard-main">

        {/* HEADER */}

        <header className="dashboard-header">

          <div>

            <h1>
              SIMAS
            </h1>

            <p>
              Sistem Informasi Administrasi Surat
            </p>

          </div>


          {/* USER */}

          <div className="header-user">

            <div className="avatar">

              {user?.name
                ?.charAt(0)
                .toUpperCase() || "A"}

            </div>

            <div className="user-info">

              <strong>
                {user?.name || "Administrator"}
              </strong>

              <span>
                {user?.role || "admin"}
              </span>

            </div>

          </div>

        </header>


        {/* CONTENT */}

        <section className="dashboard-content">

          <Outlet />

        </section>

      </main>

    </div>
  );
}

export default DashboardLayout;