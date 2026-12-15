
import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";

function Home() {

  const {
    searchQuery,
    selectedCategory
  } = useOutletContext();

  const [videos, setVideos] = useState([]);
  const [channels, setChannels] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const API_KEY ="AIzaSyC4mUGPJrzoi7M3MIQB20tS_Wc2DQk-3Ww";

  // CATEGORY QUERY
  const getCategoryQuery = (category) => {

    const categories = {
      All: "India",
      Trending: "India trending",
      Music: "Indian music songs",
      Gaming: "Gaming",
      Sports: "Sports",
      Shopping: "Shopping products",
      Podcasts: "Podcasts"
    };

    return categories[category] || "India";

  };

  // FETCH VIDEOS FUNCTION
  const fetchVideos = async (query, category) => {

    try {

      setLoading(true);
      setError("");

      // STEP 1: SEARCH VIDEOS

      let searchUrl;

      if (category === "Trending" && !searchQuery.trim()) {

        // Trending Videos

        searchUrl =
          `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails&chart=mostPopular&regionCode=IN&maxResults=20&key=${API_KEY}`;

      } else {

        // Search and Category Videos

        searchUrl =
          `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=20&order=relevance&regionCode=IN&q=${encodeURIComponent(query)}&key=${API_KEY}`;

      }

      const searchResponse = await fetch(searchUrl);

      const searchData = await searchResponse.json();

      if (!searchResponse.ok) {
        throw new Error(
          searchData.error?.message || "Video fetch failed"
        );
      }

      // GET VIDEO IDS

      const videoIds = category === "Trending" && !searchQuery.trim()
        ? (searchData.items || []).map((item) => item.id)
        : (searchData.items || [])
            .map((item) => item.id.videoId)
            .filter(Boolean);

      // GET CHANNEL IDS

      const channelIds = [
        ...new Set(
          (searchData.items || []).map(
            (item) => item.snippet.channelId
          )
        )
      ];

      if (videoIds.length === 0) {

        setVideos([]);
        setChannels([]);

        return;

      }

      // STEP 2: FETCH VIDEO DETAILS

      const videoResponse = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails&id=${videoIds.join(",")}&key=${API_KEY}`
      );

      const videoData = await videoResponse.json();

      if (!videoResponse.ok) {
        throw new Error(
          videoData.error?.message || "Video details failed"
        );
      }

      setVideos(videoData.items || []);

      // STEP 3: FETCH CHANNEL DETAILS

      if (channelIds.length > 0) {

        const channelResponse = await fetch(
          `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${channelIds.join(",")}&key=${API_KEY}`
        );

        const channelData = await channelResponse.json();

        if (!channelResponse.ok) {
          throw new Error(
            channelData.error?.message || "Channel fetch failed"
          );
        }

        setChannels(channelData.items || []);

      } else {

        setChannels([]);

      }

    } catch (error) {

      console.log("YouTube API Error:", error);

      setError(error.message);

      setVideos([]);
      setChannels([]);

    } finally {

      setLoading(false);

    }

  };

  // STEP 4: SEARCH AND CATEGORY EFFECT

  useEffect(() => {

    const query = searchQuery.trim()
      ? searchQuery.trim()
      : getCategoryQuery(selectedCategory);

    console.log("Search:", query);
    console.log("Category:", selectedCategory);

    fetchVideos(query, selectedCategory);

  }, [searchQuery, selectedCategory]);

  // FORMAT VIEWS

  const formatViews = (views) => {

    return Number(views || 0).toLocaleString("en-IN");

  };

  // PAGE HEADING

  const pageHeading = searchQuery
    ? `Search results for: ${searchQuery}`
    : selectedCategory === "All"
      ? "Recommended videos"
      : selectedCategory;

  // LOADING

  if (loading) {

    return (
      <div className="p-6 text-lg">
        Loading videos...
      </div>
    );

  }

  // ERROR

  if (error) {

    return (
      <div className="p-6 text-red-500">

        <h2 className="font-semibold">
          Something went wrong!
        </h2>

        <p>{error}</p>

      </div>
    );

  }

  return (

    <div className="min-h-screen bg-white p-3 sm:p-5 lg:p-6">

      {/* PAGE HEADING */}

      <h2 className="text-lg font-semibold mb-5">
        {pageHeading}
      </h2>

      {/* NO VIDEOS */}

      {videos.length === 0 && (

        <p className="text-center text-gray-500 py-10">
          No videos found.
        </p>

      )}

      {/* VIDEO GRID */}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-5 gap-y-8">

        {videos.map((video) => {

          const channel = channels.find(
            (item) =>
              item.id === video.snippet.channelId
          );

          const thumbnail =
            video.snippet.thumbnails.maxres?.url ||
            video.snippet.thumbnails.high?.url ||
            video.snippet.thumbnails.medium?.url;

          const channelLogo =
            channel?.snippet.thumbnails?.medium?.url ||
            channel?.snippet.thumbnails?.default?.url;

          return (

            <Link
              to={`/watch/${video.id}`}
              key={video.id}
              className="group min-w-0 block"
            >

              {/* THUMBNAIL */}

              <div className="relative w-full aspect-video overflow-hidden rounded-xl bg-gray-100">

                <img
                  src={thumbnail}
                  alt={video.snippet.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition duration-300" />

              </div>

              {/* VIDEO INFORMATION */}

              <div className="flex gap-3 mt-3">

                {/* CHANNEL LOGO */}

                <div className="shrink-0">

                  {channelLogo ? (

                    <img
                      src={channelLogo}
                      alt={video.snippet.channelTitle}
                      loading="lazy"
                      className="w-10 h-10 rounded-full object-cover"
                    />

                  ) : (

                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center font-semibold">

                      {video.snippet.channelTitle?.charAt(0)}

                    </div>

                  )}

                </div>

                {/* VIDEO DETAILS */}

                <div className="flex-1 min-w-0">

                  <h3 className="text-[15px] font-semibold leading-5 text-gray-900 line-clamp-2">

                    {video.snippet.title}

                  </h3>

                  <p className="text-sm text-gray-600 mt-2 truncate">

                    {video.snippet.channelTitle}

                  </p>

                  <p className="text-xs text-gray-500 mt-1">

                    {formatViews(video.statistics?.viewCount)} views

                    <span className="mx-1">•</span>

                    {new Date(
                      video.snippet.publishedAt
                    ).toLocaleDateString("en-IN")}

                  </p>

                </div>

              </div>

            </Link>

          );

        })}

      </div>

    </div>

  );

}

export default Home;
