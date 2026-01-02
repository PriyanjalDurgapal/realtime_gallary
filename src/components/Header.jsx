import { Image, Heart, User } from "lucide-react";
import { useUserStore } from "../store/user.store";

export default function Header({ tab, setTab }) {
  const { user } = useUserStore();

  return (
    <header className="bg-gradient-to-r from-gray-900 to-black text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="grid grid-cols-3 items-center">
          {/* LEFT: NAV */}
          <div className="flex gap-2">
            <button
              onClick={() => setTab("gallery")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                tab === "gallery"
                  ? "bg-white text-black shadow"
                  : "bg-white/10 hover:bg-white/20"
              }`}
            >
              <Image className="w-4 h-4" />
              Gallery
            </button>

            <button
              onClick={() => setTab("favorites")}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition ${
                tab === "favorites"
                  ? "bg-white text-black shadow"
                  : "bg-white/10 hover:bg-white/20"
              }`}
            >
              <Heart className="w-4 h-4" />
              Favorites
            </button>
          </div>

          {/* CENTER: TITLE */}
          <h1 className="text-center text-2xl font-bold tracking-wide">
            Real-Time Gallery
          </h1>

          {/* RIGHT: USER */}
          <div className="flex justify-end items-center gap-2 text-sm text-gray-300">
            <User className="w-4 h-4" />
            <span className="font-medium text-white">{user.name}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
