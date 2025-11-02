import React, { useState } from "react";
import thumb1 from "../assets/chess.png";
import thumb2 from "../assets/excel.png";
import thumb3 from "../assets/signal.png";
import thumb4 from "../assets/apple.png";
import thumb5 from "../assets/namo.png";
import thumb6 from "../assets/lofi.png";

const VideoGrid = () => {
  const [hovered, setHovered] = useState(null);

  const videos = [
    {
      id: "x0uinJvhNxI",
      thumbnail: thumb1,
      title: "React Crash Course for Beginners",
      channel: "DevXtra",
      views: "1.2M views",
      time: "2 days ago",
    },
    {
      id: "Ke90Tje7VS0",
      thumbnail: thumb2,
      title: "React Crash Course for Beginners",
      channel: "devxtra",
      views: "540K views",
      time: "1 week ago",
    },
    {
      id: "PkZNo7MFNFg",
      thumbnail: thumb3,
      title: "React Crash Course for Beginners",
      channel: "devxtra",
      views: "3.4M views",
      time: "2 weeks ago",
    },
    {
      id: "pfaSUYaSgRo",
      thumbnail: thumb4,
      title: "React Crash Course for Beginners",
      channel: "devxtra",
      views: "850K views",
      time: "5 days ago",

    },
    {
      id: "Oe421EPjeBE",
      thumbnail: thumb5,
      title: "React Crash Course for Beginners",
      channel: "devxtra",
      views: "1.8M views",
      time: "3 weeks ago",
    },
    {
      id: "ofTiKY74Zgk",
      thumbnail: thumb6,
      title: "React Crash Course for Beginners",
      channel: "devxtra",
      views: "620K views",
      time: "1 month ago",
    },
  ];

  return (
    <div className="pt-20 p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 overflow-hidden w-full box-border">
      {videos.map((video, i) => (
        <div
          key={i}
          className="cursor-pointer"
          onMouseEnter={() => setHovered(i)}
          onMouseLeave={() => setHovered(null)}
        >
          <div className="relative group w-full h-48 bg-black rounded-xl overflow-hidden">
            {hovered === i ? (
              <iframe
                src={`https://www.youtube.com/embed/${video.id}?autoplay=1&mute=1&controls=0`}
                title={video.title}
                className="w-full h-full rounded-xl"
                allow="autoplay; encrypted-media"
              ></iframe>
            ) : (
              <img
                src={video.thumbnail}
                alt={video.title}
                className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-105"
              />
            )}
            <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1 rounded">
              10:24
            </span>
          </div>

          <div className="mt-3 flex gap-3">

            <div className="w-10 h-10 rounded-full object-cover bg-gray-700"></div>


            <div>
              <h3 className="text-sm font-semibold text-white line-clamp-2">
                {video.title}
              </h3>
              <p className="text-xs text-gray-400">{video.channel}</p>
              <p className="text-xs text-gray-500">
                {video.views} • {video.time}
              </p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default VideoGrid;
