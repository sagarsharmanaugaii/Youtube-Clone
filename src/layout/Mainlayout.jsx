
import { useState } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

function Mainlayout() {

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const handleSearch = (query) => {
    setSearchQuery(query);
    setSelectedCategory("All");
  };

  const handleCategory = (category) => {
    setSelectedCategory(category);
    setSearchQuery("");
    setSidebarOpen(false);
  };

  return (
    <>
      <Navbar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        onSearch={handleSearch}
      />

      <div className="flex">

        <Sidebar
          sidebarOpen={sidebarOpen}
          setSidebarOpen={setSidebarOpen}
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategory}
        />

        <main className="flex-1 pt-16 md:ml-60 min-w-0">

          <Outlet
            context={{
              searchQuery,
              selectedCategory,
              setSelectedCategory
            }}
          />

        </main>

      </div>
    </>
  );
}

export default Mainlayout;
