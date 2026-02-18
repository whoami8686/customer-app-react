import { useEffect, useState } from "react";
import axios from "axios";
import NasabahForm from "./components/NasabahForm";
import NasabahList from "./components/NasabahList";

function App() {
  const [nasabah, setNasabah] = useState([]);
  const [selectedNasabah, setSelectedNasabah] = useState(null);

  const fetchData = async () => {
    try {
      const response = await axios.get("/api/teller/nasabah");
      setNasabah(response.data.data || []);
    } catch (err) {
      console.log("Gagal ambil data");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="container">
      <h1>Nasabah Teller App</h1>

      <NasabahForm
        fetchData={fetchData}
        selectedNasabah={selectedNasabah}
        setSelectedNasabah={setSelectedNasabah}
      />

      <NasabahList
        nasabah={nasabah}
        fetchData={fetchData}
        setSelectedNasabah={setSelectedNasabah}
      />
    </div>
  );
}

export default App;
