import { useState } from "react";
import { useNavigate } from "react-router-dom";

function TambahSurat() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    no_surat: "",
    asal_surat: "",
    jenis: "",
    sifat: "",
    perihal: "",
    tanggal_surat: "",
    tanggal_terima: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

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

    console.log("Data surat baru:", form);

    alert("Surat berhasil ditambahkan.");

    navigate("/admin/surat");
  };

  return (
    <div className="page-container">

      <div className="page-header">
        <div>
          <h1>Tambah Surat Masuk</h1>
          <p>Tambahkan data surat masuk baru.</p>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={() => navigate("/admin/surat")}
        >
          ← Kembali
        </button>
      </div>

      <div className="form-card">

        <form onSubmit={handleSubmit}>

          <div className="form-grid">

            <div className="form-group">
              <label>Nomor Surat *</label>

              <input
                type="text"
                name="no_surat"
                value={form.no_surat}
                onChange={handleChange}
                placeholder="Contoh: 001/SM/VI/2026"
              />
            </div>

            <div className="form-group">
              <label>Asal Surat *</label>

              <input
                type="text"
                name="asal_surat"
                value={form.asal_surat}
                onChange={handleChange}
                placeholder="Masukkan asal surat"
              />
            </div>

            <div className="form-group">
              <label>Jenis Surat *</label>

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

            <div className="form-group">
              <label>Sifat Surat *</label>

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

            <div className="form-group">
              <label>Tanggal Surat *</label>

              <input
                type="date"
                name="tanggal_surat"
                value={form.tanggal_surat}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Tanggal Terima *</label>

              <input
                type="date"
                name="tanggal_terima"
                value={form.tanggal_terima}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full">
              <label>Perihal *</label>

              <input
                type="text"
                name="perihal"
                value={form.perihal}
                onChange={handleChange}
                placeholder="Masukkan perihal surat"
              />
            </div>

          </div>

          <div className="form-actions">

            <button
              type="button"
              className="secondary-button"
              onClick={() => navigate("/admin/surat")}
            >
              Batal
            </button>

            <button
              type="submit"
              className="primary-button"
            >
              Simpan Surat
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default TambahSurat;