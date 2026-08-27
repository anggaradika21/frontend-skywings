import { useNavigate, useParams } from "react-router-dom";

function DetailSurat() {
  const navigate = useNavigate();
  const { id } = useParams();

  // ==========================================
  // DATA DUMMY
  // Nanti akan diganti dengan Laravel API
  // ==========================================

  const surat = {
    id: id,
    no_surat: "001/SM/VI/2026",
    asal_surat: "Dinas Pendidikan",
    jenis: "Dinas",
    sifat: "Biasa",
    perihal: "Undangan Rapat Koordinasi",
    tanggal_surat: "10 Juni 2026",
    tanggal_terima: "11 Juni 2026",
    status: "Diproses",
    file_surat: "surat_001.pdf",
  };

  return (
    <div className="page-container">

      {/* ==========================================
          HEADER
      ========================================== */}

      <div className="page-header">

        <div>
          <h1>Detail Surat</h1>

          <p>
            Informasi lengkap surat masuk.
          </p>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={() => navigate("/admin/surat")}
        >
          ← Kembali
        </button>

      </div>


      {/* ==========================================
          DETAIL CARD
      ========================================== */}

      <div className="detail-card">


        {/* HEADER DETAIL */}

        <div className="detail-header">

          <div>

            <span className="detail-label">
              Nomor Surat
            </span>

            <h2>
              {surat.no_surat}
            </h2>

          </div>


          {/* STATUS */}

          <span
            className={
              surat.status === "Selesai"
                ? "badge badge-success"
                : surat.status === "Diproses"
                ? "badge badge-info"
                : "badge"
            }
          >
            {surat.status}
          </span>

        </div>


        {/* ==========================================
            INFORMASI SURAT
        ========================================== */}

        <div className="detail-grid">


          {/* ASAL SURAT */}

          <div className="detail-item">

            <span>
              Asal Surat
            </span>

            <strong>
              {surat.asal_surat}
            </strong>

          </div>


          {/* JENIS SURAT */}

          <div className="detail-item">

            <span>
              Jenis Surat
            </span>

            <strong>
              {surat.jenis}
            </strong>

          </div>


          {/* SIFAT SURAT */}

          <div className="detail-item">

            <span>
              Sifat Surat
            </span>

            <strong>
              {surat.sifat}
            </strong>

          </div>


          {/* TANGGAL SURAT */}

          <div className="detail-item">

            <span>
              Tanggal Surat
            </span>

            <strong>
              {surat.tanggal_surat}
            </strong>

          </div>


          {/* TANGGAL DITERIMA */}

          <div className="detail-item">

            <span>
              Tanggal Diterima
            </span>

            <strong>
              {surat.tanggal_terima}
            </strong>

          </div>


          {/* FILE SURAT */}

          <div className="detail-item">

            <span>
              File Surat
            </span>

            <strong>
              {surat.file_surat}
            </strong>

          </div>

        </div>


        {/* ==========================================
            PERIHAL
        ========================================== */}

        <div className="detail-section">

          <span className="detail-label">
            Perihal
          </span>

          <div className="detail-content">
            {surat.perihal}
          </div>

        </div>


        {/* ==========================================
            FILE SURAT
        ========================================== */}

        <div className="detail-section">

          <span className="detail-label">
            Dokumen Surat
          </span>


          <div className="file-preview">


            {/* ICON FILE */}

            <div className="file-icon">
              PDF
            </div>


            {/* INFORMASI FILE */}

            <div className="file-info">

              <strong>
                {surat.file_surat}
              </strong>

              <span>
                Dokumen surat masuk
              </span>

            </div>


            {/* LIHAT FILE */}

            <button
              type="button"
              className="secondary-button"
              onClick={() =>
                alert(
                  "Preview file akan tersedia setelah terhubung ke Laravel."
                )
              }
            >
              Lihat File
            </button>

          </div>

        </div>


        {/* ==========================================
            ACTION
        ========================================== */}

        <div className="detail-actions">


          {/* KEMBALI */}

          <button
            type="button"
            className="secondary-button"
            onClick={() =>
              navigate("/admin/surat")
            }
          >
            Kembali
          </button>


          {/* EDIT SURAT */}

          <button
            type="button"
            className="primary-button"
            onClick={() =>
              navigate(`/admin/surat/${id}/edit`)
            }
          >
            Edit Surat
          </button>

        </div>

      </div>

    </div>
  );
}

export default DetailSurat;