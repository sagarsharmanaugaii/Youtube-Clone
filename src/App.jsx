
import { Routes, Route } from "react-router-dom";

import Mainlayout from "./layout/Mainlayout";
import Home from "./Pages/Home";
import VideoDetails from "./Pages/VideoDetails";

function App() {
  return (
    <Routes>

      <Route element={<Mainlayout />}>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Video Details */}
        <Route path="/watch/:videoId" element={<VideoDetails />} />

        {/* Sidebar Routes */}
        <Route path="/shorts" element={<h1 className="p-5 text-2xl font-bold">Shorts Feature is Upcoming</h1>} />

        <Route path="/subscriptions" element={<h1 className="p-5 text-2xl font-bold">Subscriptions Feature is Upcoming</h1>} />

        <Route path="/history" element={<h1 className="p-5 text-2xl font-bold">History Feature is Upcoming</h1>} />

        <Route path="/playlists" element={<h1 className="p-5 text-2xl font-bold">Playlists Feature is Upcoming </h1>} />

        <Route path="/your-videos" element={<h1 className="p-5 text-2xl font-bold">Your Videos Feature is Upcoming</h1>} />

        <Route path="/watch-later" element={<h1 className="p-5 text-2xl font-bold">Watch Later Feature is Upcoming</h1>} />

        <Route path="/liked-videos" element={<h1 className="p-5 text-2xl font-bold">Liked Videos Feature is Upcoming</h1>} />

      </Route>

    </Routes>
  );
}

export default App;
