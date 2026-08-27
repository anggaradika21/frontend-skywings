import {
  Mail,
  Clock3,
  Send,
  CheckCircle2,
  ArrowRight,
  FileText,
  CalendarDays,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";

function Dashboard() {
  const { user } = useAuth();

  // =====================================================
  // DATA DUMMY
  // NANTI AKAN DIAMBIL DARI LARAVEL API
  // =====================================================

  const statistics = [
    {
      title: "Total Surat Masuk",
      value: "24",
      description: "Surat diterima",
      icon: Mail,
      className: "stat-blue",
    },
    {
      title: "Menunggu Validasi",
      value: "6",
      description: "Perlu pemeriksaan",
      icon: Clock3,
      className: "stat-orange",
    },
    {
      title: "Total Disposisi",
      value: "8",
      description: "Sudah didisposisikan",
      icon: Send,
      className: "stat-purple",
    },
    {
      title: "Selesai",
      value: "10",
      description: "Surat selesai diproses",
      icon: CheckCircle2,
      className: "stat-green",
    },
  ];

  const suratValidasi = [
    {
      id: 1,
      no_surat: "001/SM/VI/2026",
      asal: "Dinas Pendidikan",
      perihal: "Undangan Rapat Koordinasi",
      tanggal: "11 Juni 2026",
      status: "Menunggu",
    },
    {
      id: 2,
      no_surat: "002/SM/VI/2026",
      asal: "Dinas Kesehatan",
      perihal: "Permohonan Data",
      tanggal: "13 Juni 2026",
      status: "Menunggu",
    },
    {
      id: 3,
      no_surat: "003/SM/VI/2026",
      asal: "Dinas Sosial",
      perihal: "Undangan Kegiatan",
      tanggal: "15 Juni 2026",
      status: "Menunggu",
    },
  ];

  const aktivitas = [
    {
      text: "Surat baru diterima",
      detail: "001/SM/VI/2026 dari Dinas Pendidikan",
      time: "10 menit lalu",
    },
    {
      text: "Surat menunggu validasi",
      detail: "002/SM/VI/2026 dari Dinas Kesehatan",
      time: "35 menit lalu",
    },
    {
      text: "Disposisi telah dibuat",
      detail: "Surat 003/SM/VI/2026",
      time: "1 jam lalu",
    },
    {
      text: "Surat selesai diproses",
      detail: "Surat 004/SM/VI/2026",
      time: "2 jam lalu",
    },
  ];

  return (
    <div className="page-container">

      {/* ==================================================
          HEADER
      ================================================== */}

      <div className="dashboard-welcome">

        <div>

          <span className="dashboard-eyebrow">
            DASHBOARD PIMPINAN
          </span>

          <h1>
            Selamat datang,{" "}
            {user?.name || "Pimpinan"}
          </h1>

          <p>
            Pantau dan kelola proses administrasi
            surat dalam satu tempat.
          </p>

        </div>

        <div className="dashboard-date">

          <CalendarDays size={18} />

          <span>
            Juni 2026
          </span>

        </div>

      </div>


      {/* ==================================================
          STATISTICS
      ================================================== */}

      <div className="statistics-grid">

        {statistics.map((item) => {

          const Icon = item.icon;

          return (
            <div
              className="stat-card"
              key={item.title}
            >

              <div
                className={`stat-icon ${item.className}`}
              >
                <Icon size={21} />
              </div>

              <div className="stat-content">

                <span className="stat-title">
                  {item.title}
                </span>

                <strong className="stat-value">
                  {item.value}
                </strong>

                <span className="stat-description">
                  {item.description}
                </span>

              </div>

            </div>
          );
        })}

      </div>


      {/* ==================================================
          MAIN GRID
      ================================================== */}

      <div className="dashboard-grid">


        {/* =================================================
            VALIDASI SURAT
        ================================================= */}

        <div className="dashboard-card validation-card">

          <div className="dashboard-card-header">

            <div>

              <div className="dashboard-card-title">

                <FileText size={19} />

                Surat Menunggu Validasi

              </div>

              <p>
                Surat yang membutuhkan pemeriksaan
                pimpinan.
              </p>

            </div>

            <button
              type="button"
              className="text-button"
              onClick={() =>
                window.location.href =
                  "/pimpinan/surat"
              }
            >
              Lihat semua
              <ArrowRight size={15} />
            </button>

          </div>


          {/* TABLE */}

          <div className="validation-table-wrapper">

            <table className="validation-table">

              <thead>

                <tr>
                  <th>No Surat</th>
                  <th>Asal Surat</th>
                  <th>Perihal</th>
                  <th>Tanggal</th>
                  <th>Status</th>
                  <th>Aksi</th>
                </tr>

              </thead>


              <tbody>

                {suratValidasi.map((surat) => (

                  <tr key={surat.id}>

                    <td>
                      <strong>
                        {surat.no_surat}
                      </strong>
                    </td>

                    <td>
                      {surat.asal}
                    </td>

                    <td>
                      {surat.perihal}
                    </td>

                    <td>
                      {surat.tanggal}
                    </td>

                    <td>

                      <span className="status-badge waiting">
                        {surat.status}
                      </span>

                    </td>

                    <td>

                      <button
                        type="button"
                        className="small-action-button"
                        onClick={() =>
                          window.location.href =
                            `/pimpinan/surat/${surat.id}`
                        }
                      >
                        Periksa
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>


        {/* =================================================
            AKTIVITAS
        ================================================= */}

        <div className="dashboard-card activity-card">

          <div className="dashboard-card-header">

            <div>

              <div className="dashboard-card-title">
                Aktivitas Terbaru
              </div>

              <p>
                Aktivitas terbaru pada sistem.
              </p>

            </div>

          </div>


          <div className="activity-list">

            {aktivitas.map((item, index) => (

              <div
                className="activity-item"
                key={index}
              >

                <div className="activity-indicator"></div>

                <div className="activity-content">

                  <strong>
                    {item.text}
                  </strong>

                  <span>
                    {item.detail}
                  </span>

                  <small>
                    {item.time}
                  </small>

                </div>

              </div>

            ))}

          </div>

        </div>

      </div>


      {/* ==================================================
          QUICK ACTION
      ================================================== */}

      <div className="quick-action-card">

        <div>

          <span className="dashboard-eyebrow">
            AKSES CEPAT
          </span>

          <h2>
            Kelola surat yang membutuhkan perhatian
          </h2>

          <p>
            Periksa surat masuk, validasi,
            dan lakukan disposisi dengan cepat.
          </p>

        </div>

        <button
          type="button"
          className="primary-button"
          onClick={() =>
            window.location.href =
              "/pimpinan/surat"
          }
        >
          Periksa Surat
          <ArrowRight size={17} />
        </button>

      </div>

    </div>
  );
}

export default Dashboard;