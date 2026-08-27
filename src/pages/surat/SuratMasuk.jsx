import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSurat } from "../../context/SuratContext";

function SuratMasuk() {
  const navigate = useNavigate();

  const {
    suratList,
    hapusSurat,
  } = useSurat();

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
    (surat) => surat.status === "Belum Diproses"
  ).length;

  // =====================================================
  // FILTER
  // =====================================================

  const filteredSurat = useMemo(() => {
    const keyword = search.toLowerCase();

    return suratList.filter((surat) => {
      const cocokSearch =
        surat.no_surat?.toLowerCase().includes(keyword) ||
        surat.asal_surat?.toLowerCase().includes(keyword) ||
        surat.perihal?.toLowerCase().includes(keyword);

      const cocokStatus =
        filterStatus === "Semua" ||
        surat.status === filterStatus;

      return cocokSearch && cocokStatus;
    });
  }, [suratList, search, filterStatus]);

  // =====================================================
  // HAPUS
  // =====================================================

  const handleHapus = (id) => {
    const yakin = window.confirm(
      "Apakah kamu yakin ingin menghapus surat ini?"
    );

    if (yakin) {
      hapusSurat(id);
    }
  };

  return (
    <div className="surat-page">

      {/* =================================================
          HERO HEADER
      ================================================= */}

      <section className="surat-hero">

        <div className="surat-hero-left">

          <div className="surat-hero-icon">
            ✉
          </div>

          <div>
            <span className="surat-eyebrow">
              SIMAS • MANAJEMEN DOKUMEN
            </span>

            <h1>
              Surat Masuk
            </h1>

            <p>
              Kelola, pantau, dan arsipkan seluruh
              surat masuk dengan lebih mudah.
            </p>
          </div>

        </div>

        <button
          type="button"
          className="surat-add-button"
          onClick={() => navigate("/admin/surat/tambah")}
        >
          <span>＋</span>
          Tambah Surat
        </button>

      </section>

      {/* =================================================
          STATISTIK
      ================================================= */}

      <section className="surat-stat-grid">

        <div className="surat-stat-card">

          <div className="surat-stat-icon">
            📚
          </div>

          <div>
            <span>Total Surat</span>
            <strong>{totalSurat}</strong>
            <small>Semua surat masuk</small>
          </div>

        </div>

        <div className="surat-stat-card">

          <div className="surat-stat-icon green">
            ✓
          </div>

          <div>
            <span>Selesai</span>
            <strong>{selesai}</strong>
            <small>Sudah ditindaklanjuti</small>
          </div>

        </div>

        <div className="surat-stat-card">

          <div className="surat-stat-icon blue">
            ↻
          </div>

          <div>
            <span>Diproses</span>
            <strong>{diproses}</strong>
            <small>Sedang ditangani</small>
          </div>

        </div>

        <div className="surat-stat-card">

          <div className="surat-stat-icon orange">
            !
          </div>

          <div>
            <span>Belum Diproses</span>
            <strong>{belumDiproses}</strong>
            <small>Menunggu tindak lanjut</small>
          </div>

        </div>

      </section>

      {/* =================================================
          TOOLBAR
      ================================================= */}

      <section className="surat-toolbar">

        <div className="surat-toolbar-title">
          <div className="surat-toolbar-icon">
            📋
          </div>

          <div>
            <h2>
              Daftar Surat Masuk
            </h2>

            <p>
              Menampilkan{" "}
              <strong>
                {filteredSurat.length}
              </strong>{" "}
              dari {totalSurat} surat
            </p>
          </div>
        </div>

        <div className="surat-toolbar-controls">

          <div className="surat-search">

            <span>
              🔍
            </span>

            <input
              type="text"
              placeholder="Cari nomor, asal, atau perihal..."
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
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

        </div>

      </section>

      {/* =================================================
          TABLE
      ================================================= */}

      <section className="surat-table-card">

        <div className="surat-table-top">

          <div>
            <span className="surat-table-label">
              DATA SURAT
            </span>

            <h2>
              Surat Masuk Terbaru
            </h2>
          </div>

          <span className="surat-data-count">
            {filteredSurat.length} Data
          </span>

        </div>

        <div className="table-wrapper">

          <table className="surat-table">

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
                      <span className="surat-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </td>

                    <td>
                      <div className="surat-number-cell">
                        <strong>
                          {surat.no_surat}
                        </strong>

                        <small>
                          ID #{surat.id}
                        </small>
                      </div>
                    </td>

                    <td>
                      <div className="surat-origin">
                        <div className="origin-avatar">
                          {surat.asal_surat
                            ?.charAt(0)
                            .toUpperCase()}
                        </div>

                        <span>
                          {surat.asal_surat}
                        </span>
                      </div>
                    </td>

                    <td>
                      <span className="surat-type">
                        {surat.jenis}
                      </span>
                    </td>

                    <td>
                      <span className="surat-subject">
                        {surat.perihal}
                      </span>
                    </td>

                    <td>
                      <span className="surat-date">
                        {surat.tanggal_surat}
                      </span>
                    </td>

                    <td>

                      <span
                        className={`surat-status ${
                          surat.status === "Selesai"
                            ? "status-selesai"
                            : surat.status === "Diproses"
                            ? "status-diproses"
                            : "status-belum"
                        }`}
                      >
                        <i></i>
                        {surat.status}
                      </span>

                    </td>

                    <td>

                      <div className="surat-actions">

                        <button
                          type="button"
                          className="action-view"
                          title="Lihat surat"
                          onClick={() =>
                            navigate(
                              `/admin/surat/${surat.id}`
                            )
                          }
                        >
                          👁
                        </button>

                        <button
                          type="button"
                          className="action-edit"
                          title="Edit surat"
                          onClick={() =>
                            navigate(
                              `/admin/edit/${surat.id}`
                            )
                          }
                        >
                          ✎
                        </button>

                        <button
                          type="button"
                          className="action-delete"
                          title="Hapus surat"
                          onClick={() =>
                            handleHapus(surat.id)
                          }
                        >
                          🗑
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td
                    colSpan="8"
                    className="surat-empty"
                  >

                    <div className="surat-empty-icon">
                      📭
                    </div>

                    <strong>
                      Tidak ada surat
                    </strong>

                    <span>
                      Belum ada data yang sesuai
                      dengan pencarian.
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

export default SuratMasuk;