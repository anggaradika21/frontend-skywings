import { createContext, useContext, useState } from "react";

// =====================================================
// CREATE CONTEXT
// =====================================================

const SuratContext = createContext(null);

// =====================================================
// DATA AWAL
// =====================================================

const dataAwal = [
  {
    id: 1,
    no_surat: "001/SM/VI/2026",
    asal_surat: "Dinas Pendidikan",
    jenis: "Dinas",
    sifat: "Biasa",
    perihal: "Undangan Rapat Koordinasi",
    tanggal_surat: "2026-06-10",
    tanggal_terima: "2026-06-11",
    file_surat: null,
    status: "Diproses",
  },
  {
    id: 2,
    no_surat: "002/SM/VI/2026",
    asal_surat: "Dinas Kesehatan",
    jenis: "Dinas",
    sifat: "Penting",
    perihal: "Permohonan Data",
    tanggal_surat: "2026-06-12",
    tanggal_terima: "2026-06-13",
    file_surat: null,
    status: "Selesai",
  },
];

// =====================================================
// PROVIDER
// =====================================================

export function SuratProvider({ children }) {
  const [suratList, setSuratList] = useState(dataAwal);

  // ===================================================
  // TAMBAH SURAT
  // ===================================================

  const tambahSurat = (dataSurat) => {
    const suratBaru = {
      id: Date.now(),

      no_surat: dataSurat.no_surat || "",
      asal_surat: dataSurat.asal_surat || "",
      jenis: dataSurat.jenis || "",
      sifat: dataSurat.sifat || "",
      perihal: dataSurat.perihal || "",
      tanggal_surat: dataSurat.tanggal_surat || "",
      tanggal_terima: dataSurat.tanggal_terima || "",
      file_surat: dataSurat.file_surat || null,

      status: dataSurat.status || "Belum Diproses",
    };

    setSuratList((prev) => [suratBaru, ...prev]);

    return suratBaru;
  };

  // ===================================================
  // AMBIL SURAT BERDASARKAN ID
  // ===================================================

  const getSuratById = (id) => {
    if (!id) return null;

    return suratList.find(
      (surat) => surat.id.toString() === id.toString()
    );
  };

  // ===================================================
  // UPDATE / EDIT SURAT
  // ===================================================

  const updateSurat = (id, dataBaru) => {
    let suratHasilUpdate = null;

    setSuratList((prev) =>
      prev.map((surat) => {
        if (surat.id.toString() === id.toString()) {
          suratHasilUpdate = {
            ...surat,
            ...dataBaru,
          };

          return suratHasilUpdate;
        }

        return surat;
      })
    );

    return suratHasilUpdate;
  };

  // ===================================================
  // HAPUS SURAT
  // ===================================================

  const hapusSurat = (id) => {
    setSuratList((prev) =>
      prev.filter(
        (surat) =>
          surat.id.toString() !== id.toString()
      )
    );
  };

  // ===================================================
  // UPDATE STATUS SURAT
  // ===================================================

  const updateStatusSurat = (id, statusBaru) => {
    setSuratList((prev) =>
      prev.map((surat) =>
        surat.id.toString() === id.toString()
          ? {
              ...surat,
              status: statusBaru,
            }
          : surat
      )
    );
  };

  // ===================================================
  // CARI SURAT
  // ===================================================

  const cariSurat = (keyword) => {
    if (!keyword) {
      return suratList;
    }

    const kataKunci = keyword.toLowerCase();

    return suratList.filter((surat) =>
      [
        surat.no_surat,
        surat.asal_surat,
        surat.jenis,
        surat.sifat,
        surat.perihal,
        surat.status,
      ]
        .join(" ")
        .toLowerCase()
        .includes(kataKunci)
    );
  };

  // ===================================================
  // RESET DATA
  // ===================================================

  const resetSurat = () => {
    setSuratList(dataAwal);
  };

  // ===================================================
  // VALUE
  // ===================================================

  const value = {
    // DATA
    suratList,

    // CRUD
    tambahSurat,
    getSuratById,
    updateSurat,
    hapusSurat,

    // TAMBAHAN
    updateStatusSurat,
    cariSurat,

    // RESET
    resetSurat,
  };

  // ===================================================
  // PROVIDER
  // ===================================================

  return (
    <SuratContext.Provider value={value}>
      {children}
    </SuratContext.Provider>
  );
}

// =====================================================
// CUSTOM HOOK
// =====================================================

export function useSurat() {
  const context = useContext(SuratContext);

  if (!context) {
    throw new Error(
      "useSurat harus digunakan di dalam SuratProvider"
    );
  }

  return context;
}