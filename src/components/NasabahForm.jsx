import { useEffect, useState, useRef } from "react";
import axios from "axios";

function NasabahForm({ fetchData, selectedNasabah, setSelectedNasabah }) {
  const [form, setForm] = useState({
    namaNasabah: "",
    noNik: "",
    alamatNasabah: "",
  });

  const [file, setFile] = useState(null);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const fileInputRef = useRef(null); 

  useEffect(() => {
    if (selectedNasabah) {
      setForm(selectedNasabah);
    }
  }, [selectedNasabah]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setError("");

    const formData = new FormData();
    formData.append("nasabah", JSON.stringify(form));

    if (file) {
      formData.append("file", file);
    }

    try {
      if (selectedNasabah) {
        await axios.put(
          `/api/teller/nasabah/${form.noNik}`,
          formData
        );
        setMessage("Nasabah berhasil diupdate");
      } else {
        await axios.post(`/api/teller/nasabah`, formData);
        setMessage("Nasabah berhasil disimpan");
      }

      setForm({
        namaNasabah: "",
        noNik: "",
        alamatNasabah: ""
      });

      setFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }

      setSelectedNasabah(null);
      fetchData();

    } catch (err) {
      console.log("FULL ERROR:", err.response);
      const backendError = err.response?.data?.errors?.[0]?.message;
      setError(backendError || "Terjadi kesalahan");
    }
  };

  return (
    <div className="card">
      <h2>{selectedNasabah ? "Edit Nasabah" : "Tambah Nasabah"}</h2>

      {error && <div className="alert error">{error}</div>}
      {message && <div className="alert success">{message}</div>}

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="namaNasabah"
          placeholder="Nama Nasabah"
          value={form.namaNasabah}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="noNik"
          placeholder="No NIK"
          value={form.noNik}
          onChange={handleChange}
          required
          disabled={selectedNasabah}
        />

        <input
          type="text"
          name="alamatNasabah"
          placeholder="Alamat"
          value={form.alamatNasabah}
          onChange={handleChange}
        />

        <input
          type="file"
          name="fileKtp"
          ref={fileInputRef}
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button type="submit">
          {selectedNasabah ? "Ubah" : "Simpan"}
        </button>

        {selectedNasabah && (
          <button className="cancel-btn"
            type="button"
            onClick={() => {
              setSelectedNasabah(null);
              setForm({
                namaNasabah: "",
                noNik: "",
                alamatNasabah: "",
              });

              if (fileInputRef.current) {
                fileInputRef.current.value = "";
              }
            }}
          >
            Batal
          </button>
        )}
      </form>
    </div>
  );
}

export default NasabahForm;
