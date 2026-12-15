
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";

function VideoDetails() {

  const { videoId } = useParams();

  const [video, setVideo] = useState(null);
  const [channel, setChannel] = useState(null);
  const [comments, setComments] = useState([]);
  const [relatedVideos, setRelatedVideos] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showDescription, setShowDescription] = useState(false);
  const [showComments, setShowComments] = useState(false);

  const API_KEY = "AIzaSyC4mUGPJrzoi7M3MIQB20tS_Wc2DQk-3Ww";

  useEffect(() => {

    const fetchVideoDetails = async () => {

      try {

        setLoading(true);
        setError("");

        setVideo(null);
        setChannel(null);
        setComments([]);
        setRelatedVideos([]);

        // STEP 1: VIDEO DETAILS

        const videoResponse = await fetch(
          `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics,contentDetails&id=${videoId}&key=${API_KEY}`
        );

        const videoData = await videoResponse.json();

        if (!videoResponse.ok) {
          throw new Error(
            videoData.error?.message || "Video fetch failed"
          );
        }

        if (!videoData.items?.length) {
          throw new Error("Video not found");
        }

        const videoInfo = videoData.items[0];

        setVideo(videoInfo);

        const channelId = videoInfo.snippet.channelId;

        // STEP 2: CHANNEL DETAILS

        const channelResponse = await fetch(
          `https://www.googleapis.com/youtube/v3/channels?part=snippet,statistics&id=${channelId}&key=${API_KEY}`
        );

        const channelData = await channelResponse.json();

        if (channelResponse.ok) {
          setChannel(channelData.items?.[0] || null);
        }

        // STEP 3: COMMENTS

        const commentResponse = await fetch(
          `https://www.googleapis.com/youtube/v3/commentThreads?part=snippet&videoId=${videoId}&maxResults=20&order=relevance&textFormat=plainText&key=${API_KEY}`
        );

        const commentData = await commentResponse.json();

        if (commentResponse.ok) {
          setComments(commentData.items || []);
        }

        // STEP 4: RELATED VIDEOS

        const relatedResponse = await fetch(
          `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=15&q=${encodeURIComponent(videoInfo.snippet.title)}&key=${API_KEY}`
        );

        const relatedData = await relatedResponse.json();

        if (relatedResponse.ok) {

          const filteredVideos = (relatedData.items || [])
            .filter(
              (item) => item.id.videoId !== videoId
            )
            .map((item) => ({
              id: item.id.videoId,
              title: item.snippet.title,
              channelTitle: item.snippet.channelTitle,
              thumbnail:
                item.snippet.thumbnails.medium?.url ||
                item.snippet.thumbnails.default?.url,
              publishedAt: item.snippet.publishedAt,
            }));

          setRelatedVideos(filteredVideos);
        }

      } catch (error) {

        console.log(error);
        setError(error.message);

      } finally {

        setLoading(false);

      }

    };

    if (videoId && API_KEY) {
      fetchVideoDetails();
    } else {
      setError("Video ID or API key missing");
      setLoading(false);
    }

  }, [videoId]);

  // FORMAT NUMBERS

  const formatNumber = (number) => {
    return Number(number || 0).toLocaleString("en-IN");
  };

  // LOADING

  if (loading) {
    return (
      <div className="p-6 text-center">
        Loading video...
      </div>
    );
  }

  // ERROR

  if (error) {
    return (
      <div className="p-6 text-red-500">
        {error}
      </div>
    );
  }

  if (!video) return null;

  const snippet = video.snippet;
  const statistics = video.statistics || {};

  const channelSnippet = channel?.snippet;
  const channelStats = channel?.statistics || {};

  return (

    <div className="w-full max-w-[1600px] mx-auto px-3 sm:px-5 py-5">

      <div className="grid grid-cols-1 xl:grid-cols-[minmax(0,1fr)_380px] gap-6">

        {/* LEFT SIDE */}

        <div className="min-w-0">

          {/* VIDEO PLAYER */}

          <div className="w-full aspect-video bg-black rounded-xl overflow-hidden">

            <iframe
              className="w-full h-full"
              src={`https://www.youtube-nocookie.com/embed/${videoId}`}
              title={snippet.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />

          </div>

          {/* VIDEO TITLE */}

          <h1 className="text-lg sm:text-xl font-bold mt-4">
            {snippet.title}
          </h1>

          {/* CHANNEL SECTION */}

          <div className="flex flex-wrap items-center justify-between gap-4 mt-4">

            <div className="flex items-center gap-3">

              <img
                src={
                  channelSnippet?.thumbnails?.medium?.url ||
                  channelSnippet?.thumbnails?.default?.url ||
                  ""
                }
                alt={snippet.channelTitle}
                className="w-11 h-11 rounded-full object-cover"
              />

              <div>

                <h3 className="font-semibold">
                  {snippet.channelTitle}
                </h3>

                <p className="text-sm text-gray-500">
                  {channelStats.hiddenSubscriberCount
                    ? "Subscriber count hidden"
                    : `${formatNumber(channelStats.subscriberCount)} subscribers`}
                </p>

              </div>

            </div>

            <button className="bg-black text-white px-5 py-2.5 rounded-full font-semibold hover:bg-gray-800">
              Subscribe
            </button>

          </div>

          {/* VIEWS AND DESCRIPTION */}

          <div className="bg-gray-100  rounded-xl p-4 mt-5">

            <div className="flex flex-wrap gap-3 text-sm font-semibold">

              <span>
                {formatNumber(statistics.viewCount)} views
              </span>

              <span>
                {new Date(snippet.publishedAt).toLocaleDateString("en-IN")}
              </span>

            </div>

            {/* DESCRIPTION */}

            <div className="mt-3">

              <p
                className={`text-sm whitespace-pre-wrap break-words ${
                  showDescription ? "" : "line-clamp-3"
                }`}
              >
                {snippet.description || "No description available."}
              </p>

              <button
                onClick={() => setShowDescription(!showDescription)}
                className="font-semibold text-sm mt-2"
              >
                {showDescription ? "Show less" : "...more"}
              </button>

            </div>

          </div>

          {/* COMMENTS SECTION */}

          <section className="mt-7">

            {/* COMMENT HEADER BUTTON */}

            <button
              onClick={() => setShowComments(!showComments)}
              className="flex items-center justify-between w-full mb-5"
            >

              <div className="flex items-center gap-3">

                <h2 className="text-xl font-bold">
                  Comments
                </h2>

                <span className="text-gray-500 text-sm">
                  {formatNumber(statistics.commentCount)}
                </span>

              </div>

              {showComments ? (
                <ChevronUp size={24} />
              ) : (
                <ChevronDown size={24} />
              )}

            </button>

            {/* COMMENTS LIST */}

            {showComments && (

              <div className="space-y-6">

                {comments.length > 0 ? (

                  comments.map((item) => {

                    const comment =
                      item.snippet.topLevelComment.snippet;

                    return (

                      <div
                        key={item.id}
                        className="flex gap-3"
                      >

                        <img
                          src={comment.authorProfileImageUrl}
                          alt={comment.authorDisplayName}
                          className="w-10 h-10 rounded-full object-cover shrink-0"
                        />

                        <div className="min-w-0">

                          <div className="flex flex-wrap items-center gap-2">

                            <h4 className="text-sm font-semibold">
                              {comment.authorDisplayName}
                            </h4>

                            <span className="text-xs text-gray-500">
                              {new Date(comment.publishedAt).toLocaleDateString("en-IN")}
                            </span>

                          </div>

                          <p className="text-sm mt-1 whitespace-pre-wrap break-words">
                            {comment.textDisplay}
                          </p>

                          <p className="text-xs text-gray-500 mt-2">
                            {formatNumber(comment.likeCount)} likes
                          </p>

                        </div>

                      </div>

                    );

                  })

                ) : (

                  <p className="text-gray-500 text-sm">
                    No comments available.
                  </p>

                )}

              </div>

            )}

          </section>

        </div>

        {/* RIGHT SIDE RELATED VIDEOS */}

        <aside className="w-full">

          <h2 className="font-bold text-lg mb-4">
            Related Videos
          </h2>

          {relatedVideos.length > 0 ? (

            <div className="flex flex-col gap-4">

              {relatedVideos.map((item) => (

                <Link
                  to={`/watch/${item.id}`}
                  key={item.id}
                  className="flex gap-3 group"
                  onClick={() => window.scrollTo(0, 0)}
                >

                  {/* THUMBNAIL */}

                  <div className="w-40 sm:w-44 shrink-0 aspect-video rounded-xl overflow-hidden bg-gray-200">

                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />

                  </div>

                  {/* VIDEO DETAILS */}

                  <div className="min-w-0">

                    <h3 className="font-semibold text-sm line-clamp-2 group-hover:text-gray-600">
                      {item.title}
                    </h3>

                    <p className="text-xs text-gray-500 mt-2">
                      {item.channelTitle}
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                      {new Date(item.publishedAt).toLocaleDateString("en-IN")}
                    </p>

                  </div>

                </Link>

              ))}

            </div>

          ) : (

            <p className="text-sm text-gray-500">
              No related videos available.
            </p>

          )}

        </aside>

      </div>

    </div>

  );

}

export default VideoDetails;
