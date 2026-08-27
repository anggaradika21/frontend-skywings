import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSurat } from "../../context/SuratContext";

function Laporan() {
  const navigate = useNavigate();
  const { suratList } = useSurat();

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");

  // =====================================================
  // STATISTIK
  // =====================================================

  const totalSurat = suratList.length;

  const selesai = suratList.filter(
    (surat) => surat.status === "Selesai"
  ).length;

  const diproses = suratList.filter(
    (surat) => surat.status === "Diproses"
  ).length;

  const belumDiproses = suratList.filter(
    (surat) =>
      surat.status === "Belum Diproses"
  ).length;

  // =====================================================
  // PERSENTASE
  // =====================================================

  const getPercentage = (jumlah) => {
    if (totalSurat === 0) return 0;

    return Math.round(
      (jumlah / totalSurat) * 100
    );
  };

  // =====================================================
  // FILTER DATA
  // =====================================================

  const filteredSurat = useMemo(() => {
    const keyword = search.toLowerCase();

    return suratList.filter((surat) => {
      const cocokSearch =
        surat.no_surat
          ?.toLowerCase()
          .includes(keyword) ||
        surat.asal_surat
          ?.toLowerCase()
          .includes(keyword) ||
        surat.perihal
          ?.toLowerCase()
          .includes(keyword);

      const cocokStatus =
        filterStatus === "Semua" ||
        surat.status === filterStatus;

      return cocokSearch && cocokStatus;
    });
  }, [suratList, search, filterStatus]);

  // =====================================================
  // RESET FILTER
  // =====================================================

  const resetFilter = () => {
    setSearch("");
    setFilterStatus("Semua");
  };

  return (
    <div className="report-page">

      {/* =================================================
          HERO
      ================================================= */}

      <section className="report-hero">

        <div className="report-hero-content">

          <div className="report-icon">
            📊
          </div>

          <div>
            <span className="report-eyebrow">
              SIMAS • ANALISIS ADMINISTRASI
            </span>

            <h1>
              Laporan Surat
            </h1>

            <p>
              Pantau perkembangan dan status
              pengelolaan surat secara menyeluruh.
            </p>
          </div>

        </div>

        <div className="report-hero-number">
          <span>Total Surat</span>

          <strong>
            {totalSurat}
          </strong>

          <small>
            Dokumen tercatat
          </small>
        </div>

      </section>

      {/* =================================================
          STATISTIC CARDS
      ================================================= */}

      <section className="report-stat-grid">

        <div className="report-stat-card total">

          <div className="report-stat-top">
            <div className="report-stat-icon">
              📚
            </div>

            <span className="report-stat-label">
              TOTAL SURAT
            </span>
          </div>

          <strong>
            {totalSurat}
          </strong>

          <span>
            Seluruh surat terdaftar
          </span>

        </div>

        <div className="report-stat-card success">

          <div className="report-stat-top">
            <div className="report-stat-icon">
              ✓
            </div>

            <span className="report-stat-label">
              SELESAI
            </span>
          </div>

          <strong>
            {selesai}
          </strong>

          <span>
            {getPercentage(selesai)}% dari total surat
          </span>

        </div>

        <div className="report-stat-card process">

          <div className="report-stat-top">
            <div className="report-stat-icon">
              ↻
            </div>

            <span className="report-stat-label">
              DIPROSES
            </span>
          </div>

          <strong>
            {diproses}
          </strong>

          <span>
            {getPercentage(diproses)}% dari total surat
          </span>

        </div>

        <div className="report-stat-card pending">

          <div className="report-stat-top">
            <div className="report-stat-icon">
              !
            </div>

            <span className="report-stat-label">
              BELUM DIPROSES
            </span>
          </div>

          <strong>
            {belumDiproses}
          </strong>

          <span>
            {getPercentage(belumDiproses)}% dari total surat
          </span>

        </div>

      </section>

      {/* =================================================
          ANALYTICS
      ================================================= */}

      <section className="report-analytics">

        <div className="report-chart-card">

          <div className="report-card-heading">

            <div>
              <span>
                RINGKASAN
              </span>

              <h2>
                Status Surat
              </h2>
            </div>

            <div className="report-mini-total">
              {totalSurat} surat
            </div>

          </div>

          <div className="status-bars">

            {/* SELESAI */}
            <div className="status-row">

              <div className="status-row-info">
                <span>
                  <i className="dot success-dot"></i>
                  Selesai
                </span>

                <strong>
                  {selesai}
                </strong>
              </div>

              <div className="status-track">
                <div
                  className="status-progress success-progress"
                  style={{
                    width: `${getPercentage(selesai)}%`,
                  }}
                ></div>
              </div>

              <small>
                {getPercentage(selesai)}%
              </small>

            </div>

            {/* DIPROSES */}
            <div className="status-row">

              <div className="status-row-info">
                <span>
                  <i className="dot process-dot"></i>
                  Diproses
                </span>

                <strong>
                  {diproses}
                </strong>
              </div>

              <div className="status-track">
                <div
                  className="status-progress process-progress"
                  style={{
                    width: `${getPercentage(diproses)}%`,
                  }}
                ></div>
              </div>

              <small>
                {getPercentage(diproses)}%
              </small>

            </div>

            {/* BELUM */}
            <div className="status-row">

              <div className="status-row-info">
                <span>
                  <i className="dot pending-dot"></i>
                  Belum Diproses
                </span>

                <strong>
                  {belumDiproses}
                </strong>
              </div>

              <div className="status-track">
                <div
                  className="status-progress pending-progress"
                  style={{
                    width: `${getPercentage(
                      belumDiproses
                    )}%`,
                  }}
                ></div>
              </div>

              <small>
                {getPercentage(belumDiproses)}%
              </small>

            </div>

          </div>

        </div>

        {/* RINGKASAN AKTIVITAS */}

        <div className="report-summary-card">

          <div className="report-card-heading">

            <div>
              <span>
                INFORMASI
              </span>

              <h2>
                Ringkasan
              </h2>
            </div>

          </div>

          <div className="summary-list">

            <div className="summary-item">
              <div className="summary-item-icon">
                📄
              </div>

              <div>
                <strong>
                  Total Dokumen
                </strong>

                <span>
                  Semua surat yang tercatat
                </span>
              </div>

              <b>
                {totalSurat}
              </b>
            </div>

            <div className="summary-item">
              <div className="summary-item-icon">
                ✓
              </div>

              <div>
                <strong>
                  Tingkat Penyelesaian
                </strong>

                <span>
                  Surat yang telah selesai
                </span>
              </div>

              <b>
                {getPercentage(selesai)}%
              </b>
            </div>

            <div className="summary-item">
              <div className="summary-item-icon">
                ⚡
              </div>

              <div>
                <strong>
                  Sedang Diproses
                </strong>

                <span>
                  Membutuhkan tindak lanjut
                </span>
              </div>

              <b>
                {diproses}
              </b>
            </div>

          </div>

        </div>

      </section>

      {/* =================================================
          FILTER
      ================================================= */}

      <section className="report-filter-card">

        <div className="report-filter-heading">

          <div className="report-filter-icon">
            🔎
          </div>

          <div>
            <h2>
              Cari & Filter Laporan
            </h2>

            <p>
              Gunakan pencarian untuk menemukan
              surat tertentu.
            </p>
          </div>

        </div>

        <div className="report-filter-controls">

          <div className="report-search">
            <span>
              🔍
            </span>

            <input
              type="text"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              placeholder="Cari nomor surat, asal surat, atau perihal..."
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
              >
                ×
              </button>
            )}
          </div>

          <select
            value={filterStatus}
            onChange={(e) =>
              setFilterStatus(e.target.value)
            }
          >
            <option value="Semua">
              Semua Status
            </option>

            <option value="Selesai">
              Selesai
            </option>

            <option value="Diproses">
              Diproses
            </option>

            <option value="Belum Diproses">
              Belum Diproses
            </option>
          </select>

          {(search || filterStatus !== "Semua") && (
            <button
              type="button"
              className="report-reset-button"
              onClick={resetFilter}
            >
              Reset
            </button>
          )}

        </div>

      </section>

      {/* =================================================
          TABLE
      ================================================= */}

      <section className="report-table-card">

        <div className="report-table-heading">

          <div>
            <span>
              DATA SURAT
            </span>

            <h2>
              Daftar Laporan
            </h2>

            <p>
              Menampilkan{" "}
              <strong>
                {filteredSurat.length}
              </strong>{" "}
              dari {totalSurat} surat
            </p>
          </div>

          <div className="report-count">
            {filteredSurat.length} Data
          </div>

        </div>

        <div className="table-wrapper">

          <table className="report-table">

            <thead>
              <tr>
                <th>No</th>
                <th>Nomor Surat</th>
                <th>Asal Surat</th>
                <th>Jenis</th>
                <th>Perihal</th>
                <th>Tanggal</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>

              {filteredSurat.length > 0 ? (

                filteredSurat.map((surat, index) => (

                  <tr key={surat.id}>

                    <td>
                      <span className="report-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </td>

                    <td>
                      <strong className="report-no-surat">
                        {surat.no_surat}
                      </strong>
                    </td>

                    <td>
                      {surat.asal_surat}
                    </td>

                    <td>
                      <span className="report-type">
                        {surat.jenis}
                      </span>
                    </td>

                    <td>
                      <span className="report-subject">
                        {surat.perihal}
                      </span>
                    </td>

                    <td>
                      {surat.tanggal_surat}
                    </td>

                    <td>

                      <span
                        className={`report-status ${
                          surat.status === "Selesai"
                            ? "status-success"
                            : surat.status === "Diproses"
                            ? "status-process"
                            : "status-pending"
                        }`}
                      >
                        <i></i>
                        {surat.status}
                      </span>

                    </td>

                    <td>

                      <button
                        type="button"
                        className="report-view-button"
                        onClick={() =>
                          navigate(
                            `/admin/surat/${surat.id}`
                          )
                        }
                      >
                        👁 Lihat
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td
                    colSpan="8"
                    className="report-empty"
                  >

                    <div>
                      🔍
                    </div>

                    <strong>
                      Data tidak ditemukan
                    </strong>

                    <span>
                      Coba ubah kata kunci atau
                      filter yang digunakan.
                    </span>

                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </section>

    </div>
  );
}

export default Laporan;