
import {
  Home, Clapperboard, PlaySquare, Clock,
  ThumbsUp, History, ListVideo, ChevronRight,
  Flame, Music2, Gamepad2, Trophy,
  ShoppingBag, Podcast
} from "lucide-react";

import { NavLink, useNavigate } from "react-router-dom";

function Sidebar({
  sidebarOpen,
  setSidebarOpen,
  selectedCategory,
  onCategoryChange
}) {

  const navigate = useNavigate();

  const menuItems = [
    { name: "Home", icon: Home, path: "/" },
    { name: "Shorts", icon: Clapperboard, path: "/shorts" },
    { name: "Subscriptions", icon: PlaySquare, path: "/subscriptions" },
  ];

  const libraryItems = [
    { name: "History", icon: History, path: "/history" },
    { name: "Playlists", icon: ListVideo, path: "/playlists" },
    { name: "Your videos", icon: PlaySquare, path: "/your-videos" },
    { name: "Watch later", icon: Clock, path: "/watch-later" },
    { name: "Liked videos", icon: ThumbsUp, path: "/liked-videos" },
  ];

  const exploreItems = [
    { name: "Trending", icon: Flame },
    { name: "Music", icon: Music2 },
    { name: "Gaming", icon: Gamepad2 ,path:"/gaming"},
    { name: "Sports", icon: Trophy },
    { name: "Shopping", icon: ShoppingBag },
    { name: "Podcasts", icon: Podcast },
  ];

  // CATEGORY CLICK FUNCTION

  const handleCategoryClick = (category) => {

    onCategoryChange(category);

    navigate("/");

    setSidebarOpen(false);

  };

  return (
    <>

      {/* MOBILE OVERLAY */}

      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 top-16 bg-black/40 z-40 md:hidden"
        />
      )}

      {/* SIDEBAR */}

      <aside
        className={`
          fixed top-16 left-0 z-50
          w-60 h-[calc(100vh-64px)]
          bg-white px-3 py-3
          overflow-y-auto
          transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
        `}
      >

        {/* MAIN MENU */}

        <div className="space-y-1">

          {menuItems.map((item) => {

            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                onClick={() => {

                  if (item.name === "Home") {
                    onCategoryChange("All");
                  }

                  setSidebarOpen(false);

                }}
                className={({ isActive }) =>
                  `flex items-center gap-5 px-3 py-3 rounded-xl text-sm
                  ${
                    isActive
                      ? "bg-gray-100 font-semibold"
                      : "hover:bg-gray-100"
                  }`
                }
              >

                <Icon size={22} />

                <span>{item.name}</span>

              </NavLink>
            );

          })}

        </div>

        <hr className="my-4 border-gray-200" />

        {/* YOU SECTION */}

        <div className="mb-2 flex items-center gap-2 px-3 font-semibold">

          <span>You</span>

          <ChevronRight size={18} />

        </div>

        <div className="space-y-1">

          {libraryItems.map((item) => {

            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className="flex items-center gap-5 px-3 py-3 rounded-xl text-sm hover:bg-gray-100"
              >

                <Icon size={21} />

                <span>{item.name}</span>

              </NavLink>
            );

          })}

        </div>

        <hr className="my-4 border-gray-200" />

        {/* SUBSCRIPTIONS */}

        <h3 className="px-3 mb-2 font-semibold">
          Subscriptions
        </h3>

        <div className="px-3 py-3 text-sm text-gray-500">
          Your subscriptions will appear here.
        </div>

        <hr className="my-4 border-gray-200" />

        {/* EXPLORE */}

        <h3 className="px-3 mb-2 font-semibold">
          Explore
        </h3>

        <div className="space-y-1">

          {exploreItems.map((item) => {

            const Icon = item.icon;

            const isSelected = selectedCategory === item.name;

            return (

              <button
                key={item.name}
                onClick={() => handleCategoryClick(item.name)}
                className={`
                  w-full flex items-center gap-5
                  px-3 py-3 rounded-xl text-sm
                  transition-colors duration-200
                  ${
                    isSelected
                      ? "bg-gray-200 font-semibold"
                      : "hover:bg-gray-100"
                  }
                `}
              >

                <Icon size={21} />

                <span>{item.name}</span>

              </button>

            );

          })}

        </div>

      </aside>

    </>
  );

}

export default Sidebar;
