import React, { useContext } from "react";
import React, { useState } from "react";

import SearchBar from "./SearchBar";
import SelectMenu from "./SelectMenu";
import CountriesList from "./CountriesList";

import { ThemeContext } from "../contexts/ThemeContext";
import { useTheme } from "../customHooks/useTheme";

const Home = () => {
  const [query, setquery] = useState("");
  // const [isDark] = useContext(ThemeContext);
  const [isDark] = useTheme();
  return (
    <main className={`${isDark ? "dark" : ""}`}>
      <div className="search-filter-container">
        <SearchBar setquery={setquery} />
        <SelectMenu setquery={setquery}/>
      </div>

      <CountriesList query={query} />

      {/* {query==='onmount'?'':<CountriesList query={query} /> as we components are mounted and unmounted based on routing in react thus in case of unmount the cleaning function will be called} */}
    </main>
  );
};

export default Home;
