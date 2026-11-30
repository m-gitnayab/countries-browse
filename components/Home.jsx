import { useState } from "react";
import SearchBar from "./SearchBar";
import SelectRegion from "./SelectRegion";
import CountriesList from "./CountriesList";
import { useTheme } from "../hooks/useTheme";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [isDark] = useTheme();
  const [isNoteVisible, setIsNoteVisible] = useState(true);
  console.log(isDark);
  return (
    <>
      <main className={`${isDark ? "dark" : ""}`}>
        <div className="search-filter-container">
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          <SelectRegion setSearchTerm={setSearchTerm} />
        </div>
        <CountriesList searchTerm={searchTerm} />
        {isNoteVisible && (
          <div className="learning-note" role="note">
            <p>
              <strong>Note:</strong> The listings page includes fewer countries
              as the Countries API is for learning purposes.
            </p>
            <button
              className="learning-note-dismiss"
              type="button"
              aria-label="Dismiss note"
              onClick={() => setIsNoteVisible(false)}
            >
              <i className="fa-solid fa-xmark" aria-hidden="true"></i>
            </button>
          </div>
        )}
      </main>
    </>
  );
}
