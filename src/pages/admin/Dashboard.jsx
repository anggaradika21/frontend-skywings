import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Dashboard() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const stats = [
    {
      title: "Total Surat",
      value: "128",
      description: "Seluruh surat masuk",
      icon: "✉",
      trend: "+12 bulan ini",
      className: "blue",
    },
    {
      title: "Sedang Diproses",
      value: "24",
      description: "Menunggu penyelesaian",
      icon: "◷",
      trend: "Perlu diperiksa",
      className: "orange",
    },
    {
      title: "Surat Selesai",
      value: "89",
      description: "Sudah selesai diproses",
      icon: "✓",
      trend: "+8 minggu ini",
      className: "green",
    },
    {
      title: "Arsip Digital",
      value: "156",
      description: "Dokumen tersimpan",
      icon: "▣",
      trend: "Data aman",
      className: "purple",
    },
  ];

  const suratTerbaru = [
    {
      id: 1,
      nomor: "001/SM/VI/2026",
      asal: "Dinas Pendidikan",
      perihal: "Undangan Rapat Koordinasi",
      status: "Diproses",
      time: "10 menit lalu",
    },
    {
      id: 2,
      nomor: "002/SM/VI/2026",
      asal: "Dinas Kesehatan",
      perihal: "Pemberitahuan Kegiatan",
      status: "Selesai",
      time: "1 jam lalu",
    },
    {
      id: 3,
      nomor: "003/SM/VI/2026",
      asal: "Kecamatan",
      perihal: "Permohonan Data Administrasi",
      status: "Diproses",
      time: "3 jam lalu",
    },
    {
      id: 4,
      nomor: "004/SM/VI/2026",
      asal: "Dinas Sosial",
      perihal: "Informasi Program Kerja",
      status: "Selesai",
      time: "Kemarin",
    },
  ];

  const activities = [
    {
      icon: "✉",
      title: "Surat baru diterima",
      desc: "Dinas Pendidikan mengirim surat baru",
      time: "10 menit lalu",
    },
    {
      icon: "✓",
      title: "Surat selesai diproses",
      desc: "Surat 002/SM/VI/2026 telah selesai",
      time: "1 jam lalu",
    },
    {
      icon: "▣",
      title: "Arsip baru ditambahkan",
      desc: "Dokumen berhasil disimpan ke arsip",
      time: "3 jam lalu",
    },
    {
      icon: "◉",
      title: "Data diperbarui",
      desc: "Informasi surat telah diperbarui",
      time: "Kemarin",
    },
  ];

  const getGreeting = () => {
    const hour = new Date().getHours();

    if (hour < 11) return "Selamat pagi";
    if (hour < 15) return "Selamat siang";
    if (hour < 18) return "Selamat sore";

    return "Selamat malam";
  };

  return (
    <div className="dashboard-container">

      {/* ================= WELCOME ================= */}

      <section className="dashboard-welcome">

        <div className="welcome-content">

          <div className="welcome-badge">
            <span className="welcome-dot"></span>
            Sistem aktif
          </div>

          <h1>
            {getGreeting()},
            <br />
            <span>
              {user?.name || "Administrator"} 👋
            </span>
          </h1>

          <p>
            Pantau aktivitas surat dan administrasi Anda
            dalam satu dashboard.
          </p>

          <button
            className="welcome-button"
            onClick={() => navigate("/admin/surat")}
          >
            <span>✉</span>
            Kelola Surat
            <span className="button-arrow">→</span>
          </button>

        </div>


        <div className="welcome-visual">

          <div className="visual-circle visual-circle-one"></div>
          <div className="visual-circle visual-circle-two"></div>

          <div className="visual-card">

            <div className="visual-card-header">
              <span>Aktivitas Hari Ini</span>
              <span className="visual-more">•••</span>
            </div>

            <div className="visual-number">
              24
            </div>

            <div className="visual-label">
              Aktivitas tercatat
            </div>

            <div className="visual-bars">

              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>
              <span></span>

            </div>

          </div>

        </div>

      </section>


      {/* ================= STATISTIK ================= */}

      <section className="stats-section">

        <div className="section-title">

          <div>
            <h2>Ringkasan Sistem</h2>
            <p>Informasi terbaru administrasi surat</p>
          </div>

          <span className="date-info">
            📅 Tahun 2026
          </span>

        </div>


        <div className="stats-grid">

          {stats.map((stat) => (

            <div
              className={`stat-card ${stat.className}`}
              key={stat.title}
            >

              <div className="stat-card-top">

                <div className="stat-icon">
                  {stat.icon}
                </div>

                <span className="stat-menu">
                  •••
                </span>

              </div>


              <div className="stat-number">
                {stat.value}
              </div>

              <h3>
                {stat.title}
              </h3>

              <p>
                {stat.description}
              </p>

              <div className="stat-footer">

                <span className="stat-trend">
                  {stat.trend}
                </span>

                <span className="stat-arrow">
                  ↗
                </span>

              </div>

            </div>

          ))}

        </div>

      </section>


      {/* ================= PROGRESS ================= */}

      <section className="dashboard-middle">

        <div className="progress-card">

          <div className="card-header">

            <div>
              <h2>Progress Pengelolaan Surat</h2>
              <p>Status penyelesaian surat bulan ini</p>
            </div>

            <span className="card-period">
              Bulan ini
            </span>

          </div>


          <div className="progress-content">

            <div className="progress-main">

              <div className="progress-percentage">
                74%
              </div>

              <span>
                Surat telah selesai
              </span>

            </div>


            <div className="progress-list">

              <div className="progress-item">

                <div className="progress-info">

                  <span>
                    <i className="progress-dot completed"></i>
                    Selesai
                  </span>

                  <strong>
                    89 Surat
                  </strong>

                </div>

                <div className="progress-bar">
                  <span
                    className="progress-fill completed"
                    style={{ width: "74%" }}
                  ></span>
                </div>

              </div>


              <div className="progress-item">

                <div className="progress-info">

                  <span>
                    <i className="progress-dot processing"></i>
                    Diproses
                  </span>

                  <strong>
                    24 Surat
                  </strong>

                </div>

                <div className="progress-bar">
                  <span
                    className="progress-fill processing"
                    style={{ width: "20%" }}
                  ></span>
                </div>

              </div>


              <div className="progress-item">

                <div className="progress-info">

                  <span>
                    <i className="progress-dot pending"></i>
                    Menunggu
                  </span>

                  <strong>
                    7 Surat
                  </strong>

                </div>

                <div className="progress-bar">
                  <span
                    className="progress-fill pending"
                    style={{ width: "6%" }}
                  ></span>
                </div>

              </div>

            </div>

          </div>

        </div>


        {/* ACTIVITY */}

        <div className="activity-card">

          <div className="card-header">

            <div>
              <h2>Aktivitas Terbaru</h2>
              <p>Aktivitas sistem terkini</p>
            </div>

            <button
              className="text-button"
              onClick={() => navigate("/admin/surat")}
            >
              Lihat semua →
            </button>

          </div>


          <div className="activity-list">

            {activities.map((activity, index) => (

              <div
                className="activity-item"
                key={index}
              >

                <div className="activity-icon">
                  {activity.icon}
                </div>

                <div className="activity-info">

                  <strong>
                    {activity.title}
                  </strong>

                  <p>
                    {activity.desc}
                  </p>

                </div>

                <span className="activity-time">
                  {activity.time}
                </span>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* ================= SURAT TERBARU ================= */}

      <section className="latest-section">

        <div className="latest-card">

          <div className="card-header">

            <div>
              <h2>Surat Masuk Terbaru</h2>
              <p>
                Daftar surat yang terakhir diterima
              </p>
            </div>

            <button
              className="secondary-button"
              onClick={() => navigate("/admin/surat")}
            >
              Lihat Semua →
            </button>

          </div>


          <div className="latest-table-wrapper">

            <table className="latest-table">

              <thead>

                <tr>

                  <th>
                    NOMOR SURAT
                  </th>

                  <th>
                    ASAL SURAT
                  </th>

                  <th>
                    PERIHAL
                  </th>

                  <th>
                    STATUS
                  </th>

                  <th>
                    WAKTU
                  </th>

                  <th>
                  </th>

                </tr>

              </thead>


              <tbody>

                {suratTerbaru.map((surat) => (

                  <tr key={surat.id}>

                    <td>

                      <div className="surat-number">
                        {surat.nomor}
                      </div>

                    </td>

                    <td>
                      {surat.asal}
                    </td>

                    <td>
                      <span className="surat-subject">
                        {surat.perihal}
                      </span>
                    </td>

                    <td>

                      <span
                        className={
                          surat.status === "Selesai"
                            ? "status status-success"
                            : "status status-processing"
                        }
                      >

                        <span className="status-small-dot"></span>

                        {surat.status}

                      </span>

                    </td>

                    <td>

                      <span className="table-time">
                        {surat.time}
                      </span>

                    </td>

                    <td>

                      <button
                        className="table-action"
                        onClick={() =>
                          navigate(
                            `/admin/surat/${surat.id}`
                          )
                        }
                      >
                        →
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      </section>

    </div>
  );
}

export default Dashboard;