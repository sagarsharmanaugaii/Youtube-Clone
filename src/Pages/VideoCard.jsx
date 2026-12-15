
import { Link } from "react-router-dom";
import { MoreVertical } from "lucide-react";

function formatViews(views) {
  const count = Number(views || 0);

  if (count >= 1000000) {
    return `${(count / 1000000).toFixed(1)}M views`;
  }

  if (count >= 1000) {
    return `${(count / 1000).toFixed(1)}K views`;
  }

  return `${count} views`;
}

function formatDate(date) {
  if (!date) return "";

  const uploaded = new Date(date);
  const now = new Date();
  const days = Math.floor((now - uploaded) / (1000 * 60 * 60 * 24));

  if (days < 1) return "Today";
  if (days < 30) return `${days} days ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;

  return `${Math.floor(days / 365)} years ago`;
}

function VideoCard({ video }) {
  const videoId = video.id;
  const snippet = video.snippet;
  const statistics = video.statistics;

  const thumbnail =
    snippet?.thumbnails?.high?.url ||
    snippet?.thumbnails?.medium?.url ||
    snippet?.thumbnails?.default?.url;

  const channel = video.channel || {};

  return (
    <div className="w-full min-w-0 group">

      {/* Thumbnail */}
      <Link to={`/watch/${videoId}`} className="block">
        <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-200">
          {thumbnail && (
            <img
              src={thumbnail}
              alt={snippet?.title || "Video thumbnail"}
              className="w-full h-full object-cover group-hover:rounded-none transition-all duration-300"
            />
          )}
        </div>
      </Link>

      {/* Video Details */}
      <div className="flex gap-3 mt-3">

        {/* Channel Image */}
        <Link
          to={`/watch/${videoId}`}
          className="shrink-0"
        >
          <img
            src={
              channel.thumbnail ||
              "https://www.gravatar.com/avatar/?d=mp"
            }
            alt={snippet?.channelTitle || "Channel"}
            className="w-9 h-9 rounded-full object-cover"
          />
        </Link>

        {/* Title and Info */}
        <div className="flex-1 min-w-0">

          <Link to={`/watch/${videoId}`}>
            <h3 className="font-semibold text-sm sm:text-base leading-5 line-clamp-2 text-gray-900">
              {snippet?.title}
            </h3>
          </Link>

          <p className="text-sm text-gray-600 mt-2 truncate">
            {snippet?.channelTitle}
          </p>

          <p className="text-xs text-gray-600 mt-1">
            {formatViews(statistics?.viewCount)}
            {" • "}
            {formatDate(snippet?.publishedAt)}
          </p>

        </div>

        <button
          type="button"
          aria-label="More options"
          className="shrink-0 h-fit p-1 rounded-full hover:bg-gray-200"
        >
          <MoreVertical size={20} />
        </button>

      </div>
    </div>
  );
}

export default VideoCard;
