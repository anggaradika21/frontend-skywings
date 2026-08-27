import { useState } from "react";
import { useAuth } from "../../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  const [nama, setNama] = useState(
    user?.name || "Administrator"
  );

  const [username, setUsername] = useState(
    user?.username || "admin"
  );

  const [email, setEmail] = useState(
    user?.email || "admin@simas.local"
  );

  const [passwordLama, setPasswordLama] = useState("");
  const [passwordBaru, setPasswordBaru] = useState("");
  const [konfirmasiPassword, setKonfirmasiPassword] =
    useState("");

  const handleSimpanProfil = (e) => {
    e.preventDefault();

    alert(
      "Perubahan profil berhasil disimpan sementara. Nanti akan disambungkan ke Laravel."
    );
  };

  const handleUbahPassword = (e) => {
    e.preventDefault();

    if (!passwordLama || !passwordBaru || !konfirmasiPassword) {
      alert("Semua kolom password wajib diisi.");
      return;
    }

    if (passwordBaru !== konfirmasiPassword) {
      alert("Konfirmasi password tidak sesuai.");
      return;
    }

    alert(
      "Password berhasil diubah sementara. Nanti akan disambungkan ke Laravel."
    );

    setPasswordLama("");
    setPasswordBaru("");
    setKonfirmasiPassword("");
  };

  return (
    <div className="page-container">

      {/* HEADER */}

      <div className="page-header">

        <div>
          <h1>Profil Saya</h1>

          <p>
            Kelola informasi profil dan keamanan akun.
          </p>
        </div>

      </div>


      {/* PROFILE HEADER */}

      <div className="profile-card">

        <div className="profile-avatar">
          {nama.charAt(0).toUpperCase()}
        </div>

        <div className="profile-summary">

          <h2>{nama}</h2>

          <p>@{username}</p>

          <span className="badge">
            {user?.role || "admin"}
          </span>

        </div>

      </div>


      {/* INFORMASI PROFIL */}

      <div className="profile-section">

        <div className="section-header">

          <div>
            <h3>Informasi Profil</h3>

            <p>
              Perbarui informasi dasar akun Anda.
            </p>
          </div>

        </div>


        <form onSubmit={handleSimpanProfil}>

          <div className="profile-form-grid">

            <div className="form-group">

              <label>Nama Lengkap</label>

              <input
                type="text"
                value={nama}
                onChange={(e) =>
                  setNama(e.target.value)
                }
                placeholder="Masukkan nama lengkap"
              />

            </div>


            <div className="form-group">

              <label>Username</label>

              <input
                type="text"
                value={username}
                onChange={(e) =>
                  setUsername(e.target.value)
                }
                placeholder="Masukkan username"
              />

            </div>


            <div className="form-group">

              <label>Email</label>

              <input
                type="email"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                placeholder="Masukkan email"
              />

            </div>


            <div className="form-group">

              <label>Role</label>

              <input
                type="text"
                value={user?.role || "admin"}
                disabled
              />

            </div>

          </div>


          <div className="profile-actions">

            <button
              type="submit"
              className="primary-button"
            >
              Simpan Perubahan
            </button>

          </div>

        </form>

      </div>


      {/* KEAMANAN */}

      <div className="profile-section">

        <div className="section-header">

          <div>
            <h3>Keamanan Akun</h3>

            <p>
              Ubah password untuk menjaga keamanan akun.
            </p>
          </div>

        </div>


        <form onSubmit={handleUbahPassword}>

          <div className="profile-form-grid">

            <div className="form-group">

              <label>Password Lama</label>

              <input
                type="password"
                value={passwordLama}
                onChange={(e) =>
                  setPasswordLama(e.target.value)
                }
                placeholder="Masukkan password lama"
              />

            </div>


            <div className="form-group">

              <label>Password Baru</label>

              <input
                type="password"
                value={passwordBaru}
                onChange={(e) =>
                  setPasswordBaru(e.target.value)
                }
                placeholder="Masukkan password baru"
              />

            </div>


            <div className="form-group">

              <label>
                Konfirmasi Password
              </label>

              <input
                type="password"
                value={konfirmasiPassword}
                onChange={(e) =>
                  setKonfirmasiPassword(e.target.value)
                }
                placeholder="Ulangi password baru"
              />

            </div>

          </div>


          <div className="profile-actions">

            <button
              type="submit"
              className="secondary-button"
            >
              Ubah Password
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default Profile;