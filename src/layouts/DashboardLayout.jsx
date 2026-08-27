import { useState } from "react";
import {
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import {
  LayoutDashboard,
  Mail,
  Archive,
  FileText,
  User,
  Info,
  LogOut,
  ShieldCheck,
  ChevronRight,
  Menu,
  Bell,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const role = user?.role || "admin";

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {
    const yakin = window.confirm(
      "Apakah kamu yakin ingin keluar dari aplikasi?"
    );

    if (!yakin) return;

    logout();
    navigate("/login");
  };

  // =====================================================
  // MENU
  // =====================================================

  const menuItems = [
    {
      title: "MENU UTAMA",

      items: [
        {
          name: "Dashboard",
          path: `/${role}/dashboard`,
          icon: LayoutDashboard,
        },

        {
          name: "Surat Masuk",
          path: `/${role}/surat`,
          icon: Mail,
        },

        {
          name: "Arsip Digital",
          path: `/${role}/arsip`,
          icon: Archive,
        },

        {
          name: "Laporan",
          path: `/${role}/laporan`,
          icon: FileText,
        },
      ],
    },

    {
      title: "LAINNYA",

      items: [
        {
          name: "Profile",
          path: `/${role}/profile`,
          icon: User,
        },

        {
          name: "Tentang",
          path: `/${role}/tentang`,
          icon: Info,
        },
      ],
    },
  ];

  return (
    <div className="app-layout">

      {/* =================================================
          MOBILE OVERLAY
      ================================================= */}

      {sidebarOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setSidebarOpen(false)}
        />
      )}


      {/* =================================================
          SIDEBAR
      ================================================= */}

      <aside
        className={`sidebar ${
          sidebarOpen ? "sidebar-open" : ""
        }`}
      >

        {/* ===============================================
            BRAND
        =============================================== */}

        <div className="sidebar-logo">

          <div className="logo-icon">
            <ShieldCheck size={21} />
          </div>

          <div className="logo-text">

            <h2>SIMAS</h2>

            <span>
              Administrasi Surat
            </span>

          </div>

        </div>


        {/* ===============================================
            USER CARD
        =============================================== */}

        <div className="sidebar-user">

          <div className="sidebar-user-avatar">

            {user?.name
              ? user.name
                  .charAt(0)
                  .toUpperCase()
              : "A"}

          </div>


          <div className="sidebar-user-info">

            <strong>
              {user?.name || "Administrator"}
            </strong>

            <span>
              {role}
            </span>

          </div>

        </div>


        {/* ===============================================
            MENU
        =============================================== */}

        <div className="sidebar-menu">

          {menuItems.map((group) => (

            <div
              className="menu-group"
              key={group.title}
            >

              <div className="menu-title">
                {group.title}
              </div>


              {group.items.map((item) => {

                const Icon = item.icon;

                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    onClick={() =>
                      setSidebarOpen(false)
                    }
                    className={({ isActive }) =>
                      `menu-item ${
                        isActive ? "active" : ""
                      }`
                    }
                  >

                    <span className="menu-icon">
                      <Icon size={18} />
                    </span>

                    <span className="menu-name">
                      {item.name}
                    </span>

                    <ChevronRight
                      size={15}
                      className="menu-arrow"
                    />

                  </NavLink>
                );

              })}

            </div>

          ))}

        </div>


        {/* ===============================================
            SIDEBAR FOOTER
        =============================================== */}

        <div className="sidebar-footer">

          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
          >

            <span className="logout-icon">
              <LogOut size={18} />
            </span>

            <span>
              Keluar
            </span>

          </button>

        </div>

      </aside>


      {/* =================================================
          MAIN CONTENT
      ================================================= */}

      <main className="main-content">


        {/* ===============================================
            TOPBAR
        =============================================== */}

        <header className="topbar">


          {/* MOBILE BUTTON */}

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() =>
              setSidebarOpen(!sidebarOpen)
            }
            aria-label="Buka menu"
          >
            <Menu size={21} />
          </button>


          {/* TOPBAR LEFT */}

          <div className="topbar-left">

            <div>

              <h3>
                Sistem Informasi Administrasi Surat
              </h3>

              <p>
                Kelola administrasi surat dengan mudah
                dan terstruktur.
              </p>

            </div>

          </div>


          {/* TOPBAR RIGHT */}

          <div className="topbar-right">


            {/* NOTIFICATION */}

            <button
              type="button"
              className="notification-button"
              title="Notifikasi"
            >

              <Bell size={19} />

              <span className="notification-dot" />

            </button>


            {/* USER */}

            <div className="user-profile">

              <div className="user-avatar">

                {user?.name
                  ? user.name
                      .charAt(0)
                      .toUpperCase()
                  : "A"}

              </div>


              <div className="user-info">

                <strong>
                  {user?.name || "Administrator"}
                </strong>

                <span>
                  {role}
                </span>

              </div>


              <ChevronRight
                size={16}
                className="user-arrow"
              />

            </div>

          </div>

        </header>


        {/* ===============================================
            PAGE CONTENT
        =============================================== */}

        <section className="content-area">
          <Outlet />
        </section>

      </main>

    </div>
  );
}

export default DashboardLayout;