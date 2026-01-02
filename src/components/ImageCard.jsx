import { Heart, Bookmark } from "lucide-react";

export default function ImageCard({
  image,
  onClick,
  reactions,
  userHasReacted,
  onReact,
  onFavorite,
}) {
  const src = image.urls?.small || image.imageUrl;

  return (
    <div className="group relative rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-2xl transition-all duration-300">
      {/* IMAGE */}
      <img
        src={src}
        alt=""
        className="w-full aspect-square object-cover cursor-pointer transition-transform duration-500 group-hover:scale-105"
        onClick={() => onClick(image)}
      />

      {/* OVERLAY */}
      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex justify-between items-center">
          {/* LOVE REACTION */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onReact("love");
            }}
            className="flex items-center gap-1 text-white bg-black/40 backdrop-blur px-3 py-1.5 rounded-full hover:bg-black/60 transition"
          >
            <Heart
              className={`w-5 h-5 ${
                userHasReacted?.("love")
                  ? "fill-red-500 text-red-500"
                  : "text-white"
              }`}
            />
            <span className="text-sm font-medium">
              {reactions["love"] || 0}
            </span>
          </button>

          {/* FAVORITE */}
          {onFavorite && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onFavorite(image);
              }}
              className="text-white bg-black/40 backdrop-blur p-2 rounded-full hover:bg-black/60 transition"
            >
              <Bookmark className="w-5 h-5" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
