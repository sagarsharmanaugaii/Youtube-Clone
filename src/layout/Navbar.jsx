
import {
  Bell,
  Menu,
  Mic,
  Plus,
  Search,
  X,
  Video,
  Radio
} from "lucide-react";

import { useState } from "react";
import { Link } from "react-router-dom";

function Navbar({ sidebarOpen, setSidebarOpen, onSearch }) {

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [listening, setListening] = useState(false);
  const [showCreatePopup, setShowCreatePopup] = useState(false);

  // SEARCH FUNCTION
  const handleSearch = (e) => {
    e.preventDefault();

    const query = searchInput.trim();

    if (!query) return;

    onSearch(query);
    setSearchOpen(false);
  };

  // VOICE SEARCH FUNCTION
  const handleVoiceSearch = () => {

    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert("Voice search is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-IN";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setListening(true);
    };

    recognition.onresult = (event) => {

      const transcript =
        event.results[0][0].transcript;

      setSearchInput(transcript);

      onSearch(transcript);

      setSearchOpen(false);
    };

    recognition.onerror = (event) => {
      console.log("Voice Search Error:", event.error);
    };

    recognition.onend = () => {
      setListening(false);
    };

    recognition.start();
  };

  return (
    <header className="fixed top-0 z-[60] w-full h-16 px-2 sm:px-4 lg:px-7 bg-gray-50 border-b border-gray-200 shadow-sm flex items-center gap-2 sm:gap-3">

      {/* MENU */}
      <button
        type="button"
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="shrink-0 p-2 hover:bg-gray-200 rounded-full"
      >
        <Menu size={24} />
      </button>

      {/* LOGO */}
      <div className="flex items-center gap-1 shrink-0">

        <img
          src="https://upload.wikimedia.org/wikipedia/commons/4/4a/Youtube-.png"
          alt="YouTube"
          className="w-8 sm:w-10 h-auto"
        />

        <Link to="/">
          <h2 className="font-semibold text-lg sm:text-xl lg:text-2xl">
            YouTube
          </h2>
        </Link>

      </div>

      {/* DESKTOP SEARCH */}
      <form
        onSubmit={handleSearch}
        className="hidden sm:flex flex-1 min-w-0 justify-center px-2 lg:px-8"
      >

        <div className="w-full max-w-2xl h-10 border border-gray-200 bg-white rounded-full flex items-center focus-within:ring-1 focus-within:ring-red-400">

          <input
            type="search"
            placeholder="Search"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className="px-4 w-full min-w-0 outline-none bg-transparent"
          />

          <button
            type="submit"
            className="w-14 md:w-20 h-full shrink-0 border-l border-gray-200 flex justify-center items-center hover:bg-gray-200 rounded-r-full"
          >
            <Search size={22} />
          </button>

        </div>

      </form>

      {/* MOBILE SEARCH ICON */}
      <div className="sm:hidden flex-1 flex justify-end">

        <button
          type="button"
          onClick={() => setSearchOpen(true)}
          className="p-2 rounded-full hover:bg-gray-200"
        >
          <Search size={23} />
        </button>

      </div>

      {/* MOBILE SEARCH */}
      {searchOpen && (

        <div className="absolute top-0 left-0 z-50 w-full h-16 px-2 bg-gray-50 flex items-center gap-2 sm:hidden">

          <button
            type="button"
            onClick={() => setSearchOpen(false)}
            className="p-2 shrink-0"
          >
            <X size={23} />
          </button>

          <form
            onSubmit={handleSearch}
            className="flex-1 min-w-0 h-10 border border-gray-300 rounded-full flex items-center bg-white"
          >

            <input
              autoFocus
              type="search"
              placeholder="Search"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="px-3 w-full min-w-0 outline-none bg-transparent"
            />

            <button
              type="submit"
              className="px-3 h-full border-l border-gray-200 rounded-r-full"
            >
              <Search size={21} />
            </button>

          </form>

          <button
            type="button"
            onClick={handleVoiceSearch}
            className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
              listening
                ? "bg-red-100 text-red-600"
                : "bg-gray-100"
            }`}
          >
            <Mic size={22} />
          </button>

        </div>

      )}

      {/* DESKTOP MIC */}
      <button
        type="button"
        onClick={handleVoiceSearch}
        className={`hidden sm:flex shrink-0 w-10 h-10 rounded-full items-center justify-center ${
          listening
            ? "bg-red-100 text-red-600"
            : "bg-white hover:bg-gray-200"
        }`}
        title="Voice Search"
      >
        <Mic size={23} />
      </button>

      {/* CREATE BUTTON */}
      <button
        type="button"
        onClick={() => setShowCreatePopup(true)}
        className="hidden md:flex shrink-0 items-center gap-2 px-4 h-10 rounded-full border bg-white hover:bg-gray-200"
      >
        <Plus size={21} />
        <span>Create</span>
      </button>

      {/* NOTIFICATION */}
      <button className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center hover:bg-gray-200">
        <Bell size={22} />
      </button>

      {/* PROFILE */}
      <button className="shrink-0 bg-blue-700 rounded-full h-9 w-9 flex items-center justify-center text-white">
        S
      </button>

      {/* CREATE POPUP */}
      {showCreatePopup && (

        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 px-4"
          onClick={() => setShowCreatePopup(false)}
        >

          <div
            className="relative w-full max-w-sm bg-white rounded-2xl p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >

            {/* CLOSE */}
            <button
              type="button"
              onClick={() => setShowCreatePopup(false)}
              className="absolute top-3 right-3 p-2 rounded-full hover:bg-gray-100"
            >
              <X size={21} />
            </button>

            {/* ICON */}
            <div className="w-16 h-16 mx-auto rounded-full bg-red-100 flex items-center justify-center text-red-600">
              <Plus size={32} />
            </div>

            {/* TITLE */}
            <h2 className="text-xl font-bold text-center mt-4">
              Create Content
            </h2>

            <p className="text-gray-500 text-sm text-center mt-2">
              New creator features are coming soon!
            </p>

            {/* OPTIONS */}
            <div className="mt-6 space-y-3">

              <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-100">
                <Video size={23} />
                <div>
                  <h3 className="font-medium">Upload Video</h3>
                  <p className="text-xs text-gray-500">
                    Coming Soon
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-100">
                <Radio size={23} />
                <div>
                  <h3 className="font-medium">Go Live</h3>
                  <p className="text-xs text-gray-500">
                    Coming Soon
                  </p>
                </div>
              </div>

            </div>

            {/* BUTTON */}
            <button
              type="button"
              onClick={() => setShowCreatePopup(false)}
              className="w-full mt-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-full font-medium"
            >
              Got it!
            </button>

          </div>

        </div>

      )}

    </header>
  );
}

export default Navbar;
