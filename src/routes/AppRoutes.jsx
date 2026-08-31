import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Login from "../pages/auth/Login";

import DashboardLayout from "../layouts/DashboardLayout";

import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

import AdminDashboard from "../pages/admin/Dashboard";

import PimpinanDashboard from "../pages/pimpinan/Dashboard";
import SuratMasukPimpinan from "../pages/pimpinan/SuratMasukPimpinan";  

import PenggunaDashboard from "../pages/pengguna/Dashboard";

import SuratMasuk from "../pages/surat/SuratMasuk";

import TambahSurat from "../pages/surat/TambahSurat";

import DetailSurat from "../pages/surat/DetailSurat";

import EditSurat from "../pages/surat/EditSurat";

import ArsipDigital from "../pages/arsip/ArsipDigital";

import Laporan from "../pages/laporan/Laporan";

import Profile from "../pages/profile/Profile";

import Tentang from "../pages/tentang/Tentang";


function AppRoutes() {
  return (
    <BrowserRouter>

      <Routes>

        {/* =========================
            LOGIN
        ========================= */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* =========================
            HALAMAN YANG HARUS LOGIN
        ========================= */}

        <Route element={<ProtectedRoute />}>


          {/* =========================
              ADMIN
          ========================= */}

          <Route
            element={
              <RoleRoute allowedRoles={["admin"]} />
            }
          >

            <Route
              path="/admin"
              element={<DashboardLayout />}
            >


              {/* =========================
                  DASHBOARD ADMIN
              ========================= */}

              <Route
                path="dashboard"
                element={<AdminDashboard />}
              />


              {/* =========================
                  SURAT MASUK
              ========================= */}

              <Route
                path="surat"
                element={<SuratMasuk />}
              />


              {/* =========================
                  TAMBAH SURAT
              ========================= */}

              <Route
                path="surat/tambah"
                element={<TambahSurat />}
              />


              {/* =========================
                  DETAIL SURAT
              ========================= */}

              <Route
                path="surat/:id"
                element={<DetailSurat />}
              />


              {/* =========================
                  EDIT SURAT
              ========================= */}

              <Route
                path="surat/:id/edit"
                element={<EditSurat />}
              />


              {/* =========================
                  ARSIP DIGITAL
              ========================= */}

              <Route
                path="arsip"
                element={<ArsipDigital />}
              />


              {/* =========================
                  LAPORAN
              ========================= */}

              <Route
                path="laporan"
                element={<Laporan />}
              />


              {/* =========================
                  PROFILE
              ========================= */}

              <Route
                path="profile"
                element={<Profile />}
              />


              {/* =========================
                  TENTANG
              ========================= */}

              <Route
                path="tentang"
                element={<Tentang />}
              />

            </Route>

          </Route>


          {/* =========================
              PIMPINAN
            ========================= */} 

          <Route
            element={
              <RoleRoute
                allowedRoles={["pimpinan"]}
              />
            }
            >  
            <Route
              path="/pimpinan"
              element={<DashboardLayout />}
            >

            {/*  DASHBOARD PIMPINAN   */}
              <Route
                path="dashboard"
                element={<PimpinanDashboard />}
              />

            {/* SURAT MASUK PIMPINAN */}
          <Route
                path="surat"
              element={<SuratMasukPimpinan />}
             />


          </Route>

         </Route>
          {/* =========================
              PENGGUNA
          ========================= */}

          <Route
            element={
              <RoleRoute
                allowedRoles={["pengguna"]}
              />
            }
          >

            <Route
              path="/pengguna"
              element={<DashboardLayout />}
            >

              <Route
                path="dashboard"
                element={<PenggunaDashboard />}
              />

            </Route>

          </Route>

        </Route>


        {/* =========================
            DEFAULT
        ========================= */}

        <Route
          path="/"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />


        {/* =========================
            HALAMAN TIDAK DITEMUKAN
        ========================= */}

        <Route
          path="*"
          element={
            <Navigate
              to="/login"
              replace
            />
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default AppRoutes;