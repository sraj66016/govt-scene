import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import SchemeList from "./components/SchemeList";
import SearchBar from "./components/SearchBar";
import schemesData from "./data/schemes.json";

function App() {
  const [searchText, setSearchText] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedSector, setSelectedSector] = useState("");
  const [schemes, setSchemes] = useState([]);

  const [states, setStates] = useState([]);
  const [sectors, setSectors] = useState([]);

  useEffect(() => {
    setSchemes(schemesData);

    // ✅ Collect unique states
    const uniqueStates = [...new Set(schemesData.map((s) => s.state))];
    setStates(uniqueStates);

    // ✅ Collect unique sectors
    const uniqueSectors = [...new Set(schemesData.map((s) => s.sector))];
    setSectors(uniqueSectors);
  }, []);

  const filteredSchemes = schemes.filter(
    (scheme) =>
      scheme.name.toLowerCase().includes(searchText.toLowerCase()) &&
      (selectedState === "" || scheme.state === selectedState) &&
      (selectedSector === "" || scheme.sector === selectedSector)
  );

  return (
    <div>
      <Navbar />
      <div className="container">
        <SearchBar
          searchText={searchText}
          setSearchText={setSearchText}
          selectedState={selectedState}
          setSelectedState={setSelectedState}
          selectedSector={selectedSector}
          setSelectedSector={setSelectedSector}
          states={states}      // ✅ pass states
          sectors={sectors}    // ✅ pass sectors
        />
        <SchemeList schemes={filteredSchemes} />
      </div>
    </div>
  );
}

export default App;
