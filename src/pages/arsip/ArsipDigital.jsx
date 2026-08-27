import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ArsipDigital() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [filterJenis, setFilterJenis] = useState("Semua");

  const [arsip] = useState([
    {
      id: 1,
      no_surat: "001/SM/VI/2026",
      asal_surat: "Dinas Pendidikan",
      jenis: "Dinas",
      perihal: "Undangan Rapat Koordinasi",
      tanggal: "10 Juni 2026",
      file: "surat_001.pdf",
    },
    {
      id: 2,
      no_surat: "002/SM/VI/2026",
      asal_surat: "Dinas Kesehatan",
      jenis: "Pemberitahuan",
      perihal: "Pemberitahuan Kegiatan",
      tanggal: "12 Juni 2026",
      file: "surat_002.pdf",
    },
    {
      id: 3,
      no_surat: "003/SM/VI/2026",
      asal_surat: "Sekretariat Daerah",
      jenis: "Undangan",
      perihal: "Undangan Rapat",
      tanggal: "15 Juni 2026",
      file: "surat_003.pdf",
    },
  ]);

  const filteredArsip = arsip.filter((item) => {
    const keyword = search.toLowerCase();

    const cocokSearch =
      item.no_surat.toLowerCase().includes(keyword) ||
      item.asal_surat.toLowerCase().includes(keyword) ||
      item.perihal.toLowerCase().includes(keyword);

    const cocokJenis =
      filterJenis === "Semua" ||
      item.jenis === filterJenis;

    return cocokSearch && cocokJenis;
  });

  const handleLihat = (id) => {
    navigate(`/admin/surat/${id}`);
  };

  return (
    <div className="archive-page">

      {/* HEADER */}
      <div className="archive-hero">
        <div className="archive-hero-left">

          <div className="archive-icon">
            📁
          </div>

          <div>
            <span className="archive-eyebrow">
              DOKUMENTASI DIGITAL
            </span>

            <h1>
              Arsip Digital
            </h1>

            <p>
              Kelola, cari, dan akses kembali seluruh
              dokumen surat yang telah diarsipkan.
            </p>
          </div>

        </div>

        <div className="archive-total">
          <span>Total Arsip</span>
          <strong>{arsip.length}</strong>
          <small>Dokumen tersimpan</small>
        </div>
      </div>

      {/* STATISTIK */}
      <div className="archive-stats">

        <div className="archive-stat-card">
          <div className="stat-icon">
            📚
          </div>

          <div>
            <span>Total Dokumen</span>
            <strong>{arsip.length}</strong>
          </div>
        </div>

        <div className="archive-stat-card">
          <div className="stat-icon">
            📄
          </div>

          <div>
            <span>Surat Dinas</span>
            <strong>
              {
                arsip.filter(
                  (item) => item.jenis === "Dinas"
                ).length
              }
            </strong>
          </div>
        </div>

        <div className="archive-stat-card">
          <div className="stat-icon">
            ✉️
          </div>

          <div>
            <span>Undangan</span>
            <strong>
              {
                arsip.filter(
                  (item) => item.jenis === "Undangan"
                ).length
              }
            </strong>
          </div>
        </div>

        <div className="archive-stat-card">
          <div className="stat-icon">
            📌
          </div>

          <div>
            <span>Hasil Pencarian</span>
            <strong>
              {filteredArsip.length}
            </strong>
          </div>
        </div>

      </div>

      {/* FILTER */}
      <div className="archive-filter-card">

        <div className="filter-title">
          <div className="filter-title-icon">
            🔎
          </div>

          <div>
            <strong>
              Cari Arsip
            </strong>

            <span>
              Temukan dokumen dengan cepat
            </span>
          </div>
        </div>

        <div className="archive-filter">

          <div className="archive-search">
            <span>🔍</span>

            <input
              type="text"
              placeholder="Cari nomor surat, asal surat, atau perihal..."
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

          <div className="archive-select">
            <select
              value={filterJenis}
              onChange={(e) =>
                setFilterJenis(e.target.value)
              }
            >
              <option value="Semua">
                Semua Jenis
              </option>

              <option value="Dinas">
                Dinas
              </option>

              <option value="Undangan">
                Undangan
              </option>

              <option value="Pemberitahuan">
                Pemberitahuan
              </option>
            </select>
          </div>

        </div>
      </div>

      {/* TABLE HEADER */}
      <div className="archive-table-card">

        <div className="archive-table-header">

          <div>
            <h2>
              Daftar Arsip
            </h2>

            <p>
              Menampilkan{" "}
              <strong>
                {filteredArsip.length}
              </strong>{" "}
              dari {arsip.length} dokumen
            </p>
          </div>

          <div className="archive-result">
            {filteredArsip.length} hasil
          </div>

        </div>

        {/* TABLE */}
        <div className="table-wrapper">

          <table className="archive-table">

            <thead>
              <tr>
                <th>No</th>
                <th>Dokumen</th>
                <th>Asal Surat</th>
                <th>Jenis</th>
                <th>Perihal</th>
                <th>Tanggal</th>
                <th>Aksi</th>
              </tr>
            </thead>

            <tbody>

              {filteredArsip.length > 0 ? (

                filteredArsip.map((item, index) => (

                  <tr key={item.id}>

                    <td>
                      <span className="archive-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </td>

                    <td>

                      <div className="document-cell">

                        <div className="pdf-icon">
                          PDF
                        </div>

                        <div>
                          <strong>
                            {item.no_surat}
                          </strong>

                          <span>
                            {item.file}
                          </span>
                        </div>

                      </div>

                    </td>

                    <td>
                      <span className="sender-name">
                        {item.asal_surat}
                      </span>
                    </td>

                    <td>

                      <span
                        className={`archive-badge ${
                          item.jenis
                            .toLowerCase()
                            .replace(
                              /\s/g,
                              "-"
                            )
                        }`}
                      >
                        {item.jenis}
                      </span>

                    </td>

                    <td>
                      <span className="subject-text">
                        {item.perihal}
                      </span>
                    </td>

                    <td>
                      <span className="date-text">
                        📅 {item.tanggal}
                      </span>
                    </td>

                    <td>

                      <button
                        type="button"
                        className="archive-view-button"
                        onClick={() =>
                          handleLihat(item.id)
                        }
                      >
                        <span>👁</span>
                        Lihat
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td
                    colSpan="7"
                    className="archive-empty"
                  >

                    <div className="empty-icon">
                      🔍
                    </div>

                    <strong>
                      Arsip tidak ditemukan
                    </strong>

                    <span>
                      Coba gunakan kata kunci
                      atau filter yang berbeda.
                    </span>

                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default ArsipDigital;