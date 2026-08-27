function Tentang() {
  return (
    <div className="page-container">

      {/* HEADER */}
      <div className="page-header">
        <div>
          <h1>Tentang SIMAS</h1>
          <p>
            Informasi mengenai Sistem Informasi Administrasi Surat.
          </p>
        </div>
      </div>


      {/* INTRO */}
      <div className="about-card">

        <div className="about-logo">
          S
        </div>

        <div className="about-intro">
          <h2>SIMAS</h2>

          <p>
            Sistem Informasi Administrasi Surat merupakan
            aplikasi yang digunakan untuk membantu proses
            pengelolaan administrasi surat secara digital.
          </p>
        </div>

      </div>


      {/* INFORMASI */}
      <div className="about-grid">

        <div className="about-section">

          <div className="about-icon">
            ✓
          </div>

          <div>
            <h3>Pengelolaan Surat</h3>

            <p>
              Membantu proses pencatatan dan pengelolaan
              surat masuk secara lebih terstruktur.
            </p>
          </div>

        </div>


        <div className="about-section">

          <div className="about-icon">
            ▣
          </div>

          <div>
            <h3>Arsip Digital</h3>

            <p>
              Menyimpan dokumen surat dalam bentuk digital
              sehingga lebih mudah dicari dan dikelola.
            </p>
          </div>

        </div>


        <div className="about-section">

          <div className="about-icon">
            ≡
          </div>

          <div>
            <h3>Laporan</h3>

            <p>
              Menyediakan informasi dan rekapitulasi
              surat berdasarkan data yang tersedia.
            </p>
          </div>

        </div>


        <div className="about-section">

          <div className="about-icon">
            ◉
          </div>

          <div>
            <h3>Akses Pengguna</h3>

            <p>
              Sistem menyediakan akses berdasarkan peran
              pengguna dalam aplikasi.
            </p>
          </div>

        </div>

      </div>


      {/* VERSI */}
      <div className="about-footer">

        <span>
          SIMAS
        </span>

        <span>
          Sistem Informasi Administrasi Surat
        </span>

        <span>
          Versi 1.0.0
        </span>

      </div>

    </div>
  );
}

export default Tentang;