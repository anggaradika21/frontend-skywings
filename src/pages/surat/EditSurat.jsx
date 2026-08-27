import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Save,
  FileText,
  Building2,
  CalendarDays,
  Tag,
  ShieldCheck,
  Upload,
} from "lucide-react";

import { useSurat } from "../../context/SuratContext";

function EditSurat() {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    getSuratById,
    updateSurat,
  } = useSurat();

  // Ambil data surat berdasarkan ID
  const surat = getSuratById(id);

  const [form, setForm] = useState(() => ({
    no_surat: surat?.no_surat || "",
    asal_surat: surat?.asal_surat || "",
    jenis: surat?.jenis || "",
    sifat: surat?.sifat || "",
    perihal: surat?.perihal || "",
    tanggal_surat: surat?.tanggal_surat || "",
    tanggal_terima: surat?.tanggal_terima || "",
    file_surat: surat?.file_surat || null,
  }));

  const [loading, setLoading] = useState(false);

  // ==========================================
  // CEK DATA
  // ==========================================

  if (!surat) {
    return (
      <div className="page-container">

        <div className="form-card">
          <h2>Surat tidak ditemukan</h2>

          <p>
            Data surat dengan ID {id} tidak tersedia.
          </p>

          <button
            type="button"
            className="secondary-button"
            onClick={() => navigate("/admin/surat")}
          >
            ← Kembali ke Surat Masuk
          </button>

        </div>

      </div>
    );
  }

  // ==========================================
  // HANDLE INPUT
  // ==========================================

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  // ==========================================
  // SIMPAN PERUBAHAN
  // ==========================================

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !form.no_surat ||
      !form.asal_surat ||
      !form.jenis ||
      !form.sifat ||
      !form.perihal ||
      !form.tanggal_surat ||
      !form.tanggal_terima
    ) {
      alert("Mohon lengkapi semua data surat.");
      return;
    }

    setLoading(true);

    updateSurat(id, {
      no_surat: form.no_surat,
      asal_surat: form.asal_surat,
      jenis: form.jenis,
      sifat: form.sifat,
      perihal: form.perihal,
      tanggal_surat: form.tanggal_surat,
      tanggal_terima: form.tanggal_terima,
      file_surat: form.file_surat,
    });

    setTimeout(() => {
      setLoading(false);

      alert("Perubahan surat berhasil disimpan.");

      navigate(`/admin/surat/${id}`);
    }, 400);
  };

  return (
    <div className="page-container">

      {/* ==========================================
          HEADER
      ========================================== */}

      <div className="page-header">

        <div className="page-header-left">

          <button
            type="button"
            className="icon-back-button"
            onClick={() =>
              navigate(`/admin/surat/${id}`)
            }
            title="Kembali"
          >
            <ArrowLeft size={20} />
          </button>

          <div>

            <div className="page-breadcrumb">
              Surat Masuk / Edit Surat
            </div>

            <h1>Edit Surat</h1>

            <p>
              Perbarui informasi surat masuk dengan data terbaru.
            </p>

          </div>

        </div>


        <div className="page-header-status">
          <span className="status-dot"></span>
          Edit Data
        </div>

      </div>


      {/* ==========================================
          LAYOUT
      ========================================== */}

      <div className="edit-layout">

        {/* ========================================
            FORM UTAMA
        ======================================== */}

        <div className="form-card edit-main-card">

          <div className="card-title">

            <div className="card-title-icon">
              <FileText size={20} />
            </div>

            <div>
              <h2>Informasi Surat</h2>

              <p>
                Perbarui data surat dengan benar.
              </p>
            </div>

          </div>


          <form onSubmit={handleSubmit}>

            {/* =====================================
                DATA UTAMA
            ===================================== */}

            <div className="form-section">

              <div className="form-section-title">
                <FileText size={18} />
                Data Utama
              </div>


              <div className="form-grid">

                {/* NOMOR SURAT */}

                <div className="form-group">

                  <label>
                    Nomor Surat <span>*</span>
                  </label>

                  <div className="input-icon-wrapper">

                    <FileText size={17} />

                    <input
                      type="text"
                      name="no_surat"
                      value={form.no_surat}
                      onChange={handleChange}
                      placeholder="Contoh: 001/SM/VI/2026"
                    />

                  </div>

                </div>


                {/* ASAL SURAT */}

                <div className="form-group">

                  <label>
                    Asal Surat <span>*</span>
                  </label>

                  <div className="input-icon-wrapper">

                    <Building2 size={17} />

                    <input
                      type="text"
                      name="asal_surat"
                      value={form.asal_surat}
                      onChange={handleChange}
                      placeholder="Nama instansi/pengirim"
                    />

                  </div>

                </div>


                {/* JENIS */}

                <div className="form-group">

                  <label>
                    Jenis Surat <span>*</span>
                  </label>

                  <div className="input-icon-wrapper">

                    <Tag size={17} />

                    <select
                      name="jenis"
                      value={form.jenis}
                      onChange={handleChange}
                    >
                      <option value="">
                        Pilih jenis surat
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

                      <option value="Permohonan">
                        Permohonan
                      </option>
                    </select>

                  </div>

                </div>


                {/* SIFAT */}

                <div className="form-group">

                  <label>
                    Sifat Surat <span>*</span>
                  </label>

                  <div className="input-icon-wrapper">

                    <ShieldCheck size={17} />

                    <select
                      name="sifat"
                      value={form.sifat}
                      onChange={handleChange}
                    >
                      <option value="">
                        Pilih sifat surat
                      </option>

                      <option value="Biasa">
                        Biasa
                      </option>

                      <option value="Penting">
                        Penting
                      </option>

                      <option value="Rahasia">
                        Rahasia
                      </option>
                    </select>

                  </div>

                </div>


                {/* TANGGAL SURAT */}

                <div className="form-group">

                  <label>
                    Tanggal Surat <span>*</span>
                  </label>

                  <div className="input-icon-wrapper">

                    <CalendarDays size={17} />

                    <input
                      type="date"
                      name="tanggal_surat"
                      value={form.tanggal_surat}
                      onChange={handleChange}
                    />

                  </div>

                </div>


                {/* TANGGAL TERIMA */}

                <div className="form-group">

                  <label>
                    Tanggal Diterima <span>*</span>
                  </label>

                  <div className="input-icon-wrapper">

                    <CalendarDays size={17} />

                    <input
                      type="date"
                      name="tanggal_terima"
                      value={form.tanggal_terima}
                      onChange={handleChange}
                    />

                  </div>

                </div>


                {/* PERIHAL */}

                <div className="form-group full">

                  <label>
                    Perihal <span>*</span>
                  </label>

                  <input
                    type="text"
                    name="perihal"
                    value={form.perihal}
                    onChange={handleChange}
                    placeholder="Masukkan perihal surat"
                  />

                </div>

              </div>

            </div>


            {/* =====================================
                DOKUMEN
            ===================================== */}

            <div className="form-section">

              <div className="form-section-title">
                <Upload size={18} />
                Dokumen Surat
              </div>

              <div className="upload-box">

                <div className="upload-icon">
                  <Upload size={24} />
                </div>

                <div className="upload-content">

                  <strong>
                    Ganti dokumen surat
                  </strong>

                  <p>
                    PDF, JPG, JPEG, atau PNG.
                  </p>

                  <label className="upload-button">
                    Pilih File

                    <input
                      type="file"
                      name="file_surat"
                      accept=".pdf,.jpg,.jpeg,.png"
                      onChange={handleChange}
                      hidden
                    />
                  </label>

                  {form.file_surat && (
                    <div className="selected-file">

                      File:
                      {" "}
                      <strong>
                        {form.file_surat.name ||
                          form.file_surat}
                      </strong>

                    </div>
                  )}

                </div>

              </div>

            </div>


            {/* =====================================
                BUTTON
            ===================================== */}

            <div className="form-actions">

              <button
                type="button"
                className="secondary-button"
                onClick={() =>
                  navigate(`/admin/surat/${id}`)
                }
              >
                Batal
              </button>


              <button
                type="submit"
                className="primary-button"
                disabled={loading}
              >

                <Save size={18} />

                {loading
                  ? "Menyimpan..."
                  : "Simpan Perubahan"}

              </button>

            </div>

          </form>

        </div>


        {/* ========================================
            SIDE INFORMATION
        ======================================== */}

        <div className="edit-side-card">

          <div className="side-card-header">

            <ShieldCheck size={19} />

            Informasi Surat

          </div>


          <div className="side-info-item">

            <span>ID Surat</span>

            <strong>
              #{id}
            </strong>

          </div>


          <div className="side-info-item">

            <span>Status</span>

            <strong className="side-status">
              {surat.status}
            </strong>

          </div>


          <div className="side-info-item">

            <span>Jenis</span>

            <strong>
              {surat.jenis}
            </strong>

          </div>


          <div className="side-note">

            <strong>
              Perhatian
            </strong>

            <p>
              Pastikan informasi surat sudah
              benar sebelum menyimpan perubahan.
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default EditSurat;