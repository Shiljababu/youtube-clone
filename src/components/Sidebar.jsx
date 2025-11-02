import homeIcon from "../assets/home.png";
import shortsIcon from "../assets/shorts.png";
import subsIcon from "../assets/subscription.png";
import historyIcon from "../assets/history.png";
import playlistIcon from "../assets/playlists.png";
import watchlaterIcon from "../assets/watchlater.png";
import likedIcon from "../assets/liked.png";
import downloadsIcon from "../assets/download.png";
import shoppingIcon from "../assets/shopping.png";
import musicIcon from "../assets/music.png";
import movieIcon from "../assets/movies.png";
import liveIcon from "../assets/live.png";
import gamingIcon from "../assets/gaming.png";
import newsIcon from "../assets/news.png";
import sportsIcon from "../assets/sports.png";
import courseIcon from "../assets/course.png";
import fashionIcon from "../assets/fashion.png";
import podcastIcon from "../assets/podcast.png";

const Sidebar = ({ isOpen }) => {
  return (
    <aside
      className={`fixed top-0 left-0 h-screen bg-[#0f0f0f] text-white p-4 overflow-y-auto transition-transform duration-300 z-40
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0 md:w-56`}
    >
      <div className="mt-14 flex flex-col gap-1">
        {/* Main */}
        <SidebarItem icon={homeIcon} label="Home" active />
        <SidebarItem icon={shortsIcon} label="Shorts" />
        <SidebarItem icon={subsIcon} label="Subscriptions" />

        <hr className="border-gray-700 my-3" />

        {/* You section */}
        <h3 className="text-sm font-semibold px-2 mb-1">You</h3>
        <SidebarItem icon={historyIcon} label="History" />
        <SidebarItem icon={playlistIcon} label="Playlists" />
        <SidebarItem icon={watchlaterIcon} label="Watch Later" />
        <SidebarItem icon={likedIcon} label="Liked Videos" />
        <SidebarItem icon={downloadsIcon} label="Downloads" />

        <hr className="border-gray-700 my-3" />

        {/* Explore section */}
        <h3 className="text-sm font-semibold px-2 mb-1">Explore</h3>
        <SidebarItem icon={shoppingIcon} label="Shopping" />
        <SidebarItem icon={musicIcon} label="Music" />
        <SidebarItem icon={movieIcon} label="Movies" />
        <SidebarItem icon={liveIcon} label="Live" />
        <SidebarItem icon={gamingIcon} label="Gaming" />
        <SidebarItem icon={newsIcon} label="News" />
        <SidebarItem icon={sportsIcon} label="Sports" />
        <SidebarItem icon={courseIcon} label="Courses" />
        <SidebarItem icon={fashionIcon} label="Fashion & Beauty" />
        <SidebarItem icon={podcastIcon} label="Podcasts" />
      </div>
    </aside>
  );
};

const SidebarItem = ({ icon, label }) => (
  <div
    className="flex items-center gap-4 px-3 py-2 rounded-lg cursor-pointer transition-colors duration-200 hover:bg-[#272727]"
  >
    <img src={icon} alt={label} className="w-5 h-5 object-contain" />
    <span className="text-sm">{label}</span>
  </div>
);

export default Sidebar;
