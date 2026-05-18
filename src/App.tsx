/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { Heart, MessageCircle, Share2, Music2, User, Search, Home, PlusSquare, Compass } from "lucide-react";
import { useState } from "react";

interface Video {
  id: string;
  title: string;
  user: string;
  description: string;
  music: string;
  likes: string;
  comments: string;
  color: string;
}

const VIDEOS: Video[] = [
  {
    id: "1",
    title: "Funny Video",
    user: "@funny_guy",
    description: "You won't believe what happened today! 😂 #funny #lol",
    music: "Original Sound - Funny Guy",
    likes: "1.2M",
    comments: "45.2K",
    color: "bg-gradient-to-br from-purple-900 to-indigo-900",
  },
  {
    id: "2",
    title: "Football Highlights",
    user: "@soccer_pro",
    description: "Insane goal from last night's match. What a hit! ⚽️🔥",
    music: "Stadium Energy - Sports Mix",
    likes: "850K",
    comments: "12.1K",
    color: "bg-gradient-to-br from-green-900 to-emerald-900",
  },
  {
    id: "3",
    title: "Dance Challenge",
    user: "@dance_queen",
    description: "Can you keep up with this beat? 💃✨ #dance #trending",
    music: "Summer Vibes 2024 - Viral Hit",
    likes: "2.4M",
    comments: "98.5K",
    color: "bg-gradient-to-br from-pink-900 to-rose-900",
  },
  {
    id: "4",
    title: "Comedy Clip",
    user: "@laugh_factory",
    description: "When the waiter asks how the food is... 🍽️💀",
    music: "Canned Laughter - Retro",
    likes: "500K",
    comments: "8.9K",
    color: "bg-gradient-to-br from-orange-900 to-amber-900",
  },
];

interface VideoCardProps {
  video: Video;
  key?: string | number;
}

function VideoCard({ video }: VideoCardProps) {
  const [liked, setLiked] = useState(false);

  return (
    <div className="relative h-full w-full snap-start overflow-hidden bg-black flex items-center justify-center">
      {/* Background/Video Placeholder */}
      <div className={`absolute inset-0 ${video.color} opacity-40 blur-3xl`} />
      
      {/* Content Area */}
      <div className="relative z-10 w-full h-full flex flex-col justify-end p-6 pb-20">
        <div className="flex justify-between items-end">
          {/* Bottom Info */}
          <div className="max-w-[80%] text-white space-y-3">
            <div className="flex items-center space-x-2">
              <span className="font-bold text-lg">{video.user}</span>
              <button className="bg-white text-black px-3 py-0.5 rounded-full text-xs font-bold">
                Follow
              </button>
            </div>
            <p className="text-sm line-clamp-2 opacity-90">{video.description}</p>
            <div className="flex items-center space-x-2 text-xs">
              <Music2 size={14} className="animate-spin-slow" />
              <div className="overflow-hidden whitespace-nowrap">
                <motion.span 
                  animate={{ x: [0, -100] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                  className="inline-block"
                >
                  {video.music} &nbsp;&nbsp;&nbsp;&nbsp; {video.music}
                </motion.span>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="flex flex-col items-center space-y-6">
            <div className="flex flex-col items-center space-y-1">
              <motion.button
                whileTap={{ scale: 0.8 }}
                onClick={() => setLiked(!liked)}
                className={`p-3 rounded-full bg-white/10 backdrop-blur-md transition-colors ${liked ? 'text-rose-500' : 'text-white'}`}
              >
                <Heart size={28} fill={liked ? "currentColor" : "none"} />
              </motion.button>
              <span className="text-xs text-white font-medium">{video.likes}</span>
            </div>

            <div className="flex flex-col items-center space-y-1">
              <button className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white">
                <MessageCircle size={28} />
              </button>
              <span className="text-xs text-white font-medium">{video.comments}</span>
            </div>

            <div className="flex flex-col items-center space-y-1">
              <button className="p-3 rounded-full bg-white/10 backdrop-blur-md text-white">
                <Share2 size={28} />
              </button>
              <span className="text-xs text-white font-medium">Share</span>
            </div>

            <motion.div 
               animate={{ rotate: 360 }}
               transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
               className="w-12 h-12 rounded-full border-2 border-white/20 p-1 mt-4"
            >
              <div className="w-full h-full rounded-full bg-gradient-to-tr from-gray-700 to-gray-500 flex items-center justify-center">
                 <User size={20} className="text-white/60" />
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Large Placeholder Text (from Flutter example) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <h2 className="text-4xl md:text-6xl font-black text-white/20 uppercase tracking-tighter italic">
          {video.title}
        </h2>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState("Home");

  return (
    <div className="fixed inset-0 bg-black flex flex-col">
      {/* Header */}
      <header className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4">
        <h1 className="text-xl font-black text-white italic tracking-tighter">
          Rhatio<span className="text-rose-500">TV</span>
        </h1>
        <div className="flex space-x-6 text-sm font-bold text-white/50">
          <button className="text-white">Following</button>
          <button className="relative">
            For You
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-rose-500 rounded-full" />
          </button>
        </div>
        <button className="text-white">
          <Search size={22} />
        </button>
      </header>

      {/* Feed */}
      <main className="flex-1 h-full overflow-y-scroll snap-y snap-mandatory scroll-smooth no-scrollbar">
        {VIDEOS.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </main>

      {/* Bottom Nav */}
      <nav className="absolute bottom-0 left-0 right-0 h-16 bg-black border-t border-white/10 flex items-center justify-around z-50">
        <button 
          onClick={() => setActiveTab("Home")}
          className={`flex flex-col items-center space-y-1 ${activeTab === "Home" ? "text-white" : "text-white/40"}`}
        >
          <Home size={22} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Home</span>
        </button>
        <button 
          onClick={() => setActiveTab("Discover")}
          className={`flex flex-col items-center space-y-1 ${activeTab === "Discover" ? "text-white" : "text-white/40"}`}
        >
          <Compass size={22} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Discover</span>
        </button>
        <button className="text-white">
          <div className="relative w-12 h-8">
            <div className="absolute left-0 w-full h-full bg-[#00f2ea] rounded-lg" />
            <div className="absolute right-0 w-full h-full bg-[#ff0050] rounded-lg" />
            <div className="absolute top-0 left-[2px] right-[2px] h-full bg-white rounded-lg flex items-center justify-center">
              <PlusSquare size={20} className="text-black" />
            </div>
          </div>
        </button>
        <button 
          onClick={() => setActiveTab("Inbox")}
          className={`flex flex-col items-center space-y-1 ${activeTab === "Inbox" ? "text-white" : "text-white/40"}`}
        >
          <MessageCircle size={22} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Inbox</span>
        </button>
        <button 
          onClick={() => setActiveTab("Profile")}
          className={`flex flex-col items-center space-y-1 ${activeTab === "Profile" ? "text-white" : "text-white/40"}`}
        >
          <User size={22} />
          <span className="text-[10px] font-bold uppercase tracking-widest">Profile</span>
        </button>
      </nav>

      <style dangerouslySetInnerHTML={{ __html: `
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 8s linear infinite;
        }
      `}} />
    </div>
  );
}

