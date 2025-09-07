import React, { useContext } from "react";
import { DashboardContext } from "../context/DashboardContext";

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useContext(DashboardContext);

  return (
    <input
      type="text"
      placeholder="Search Anything..."
      className="border p-2 rounded w-full max-w-2xl mb-4"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  );
};

export default SearchBar;
