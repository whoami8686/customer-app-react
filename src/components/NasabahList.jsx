import axios from "axios";

function NasabahList({ nasabah, fetchData, setSelectedNasabah }) {

  const handleDelete = async (noNik) => {
    if (!window.confirm("Yakin ingin menghapus?")) return;

    try {
      await axios.delete(`/api/teller/nasabah/${noNik}`);
      fetchData();
    } catch (err) {
      alert("Gagal menghapus data");
      console.log(err.response || err);
    }
  };

  return (
    <div className="card">
      <h2>List Nasabah</h2>

      {nasabah.length === 0 ? (
        <p>Belum ada data nasabah</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>No NIK</th>
              <th>Nama</th>
              <th>Alamat</th>
              <th>KTP</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {nasabah.map((n) => (
              <tr key={n.noNik}>
                <td>{n.noNik}</td>
                <td>{n.namaNasabah}</td>
                <td>{n.alamatNasabah}</td>

                <td>
                  {n.nikUploadPath ? (
                    <a
                      href={`http://localhost:8082/${n.nikUploadPath}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Lihat File
                    </a>
                  ) : (
                    "No File"
                  )}
                </td>

                <td>
                  <button onClick={() => setSelectedNasabah(n)}>
                    Lihat Data
                  </button>

                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(n.noNik)}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default NasabahList;
