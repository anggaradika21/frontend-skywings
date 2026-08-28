import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useSurat } from "../../context/SuratContext";

function SuratMasukPimpinan() {
  const navigate = useNavigate();
  const { suratList } = useSurat();

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");

  const filteredSurat = suratList.filter((surat) => {
    const keyword = search.toLowerCase();

    const cocokSearch =
      surat.no_surat?.toLowerCase().includes(keyword) ||
      surat.asal_surat?.toLowerCase().includes(keyword) ||
      surat.perihal?.toLowerCase().includes(keyword);

    const cocokStatus =
      filterStatus === "Semua" ||
      surat.status === filterStatus;

    return cocokSearch && cocokStatus;
  });

  return (
    <div className="page-container">

      {/* HEADER */}
      <div className="page-header">
        <div>
          <h1>Surat Masuk</h1>
          <p>
            Daftar surat masuk yang perlu dipantau.
          </p>
        </div>
      </div>

      {/* FILTER */}
      <div className="filter-card">
        <div className="search-box">
          <input
            type="text"
            placeholder="Cari nomor surat, asal, atau perihal..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="filter-box">
          <select
            value={filterStatus}
            onChange={(e) =>
              setFilterStatus(e.target.value)
            }
          >
            <option value="Semua">
              Semua Status
            </option>

            <option value="Belum Diproses">
              Belum Diproses
            </option>

            <option value="Diproses">
              Diproses
            </option>

            <option value="Selesai">
              Selesai
            </option>
          </select>
        </div>
      </div>

      {/* INFO */}
      <div className="archive-info">
        <span>
          Menampilkan{" "}
          <strong>{filteredSurat.length}</strong>{" "}
          surat
        </span>
      </div>

      {/* TABLE */}
      <div className="table-card">
        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>No</th>
                <th>Nomor Surat</th>
                <th>Asal Surat</th>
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
                    <td>{index + 1}</td>

                    <td>
                      <strong>
                        {surat.no_surat}
                      </strong>
                    </td>

                    <td>
                      {surat.asal_surat}
                    </td>

                    <td>
                      {surat.perihal}
                    </td>

                    <td>
                      {surat.tanggal_surat}
                    </td>

                    <td>
                      <span className="badge">
                        {surat.status}
                      </span>
                    </td>

                    <td>
                      <button
                        type="button"
                        className="secondary-button"
                        onClick={() =>
                          navigate(
                            `/pimpinan/surat/${surat.id}`
                          )
                        }
                      >
                        Lihat
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="7"
                    className="empty-data"
                  >
                    Tidak ada surat yang ditemukan.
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

export default SuratMasukPimpinan;