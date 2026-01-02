import { useState } from "react";
import { X, Heart, Flame, Laugh, Eye, Hand, Frown, Send } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

const REACTIONS = [
  { key: "love", icon: Heart },
  { key: "laugh", icon: Laugh },
  { key: "wow", icon: Eye },
  { key: "fire", icon: Flame },
  { key: "clap", icon: Hand },
  { key: "sad", icon: Frown },
];

export default function ImageModal({
  image,
  reactions,
  userHasReacted,
  onToggleReaction,
  comments,
  onAddComment,
  onClose,
}) {
  const [text, setText] = useState("");

  const submit = () => {
    if (!text.trim()) return;
    onAddComment(image.id, text.trim());
    setText("");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl w-full max-w-5xl max-h-[90vh] overflow-hidden shadow-2xl animate-scale-in flex flex-col">
        {/* IMAGE SECTION — FIXED RATIO */}
        <div className="relative bg-black">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-black/60 text-white p-2 rounded-full hover:bg-black transition"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Aspect ratio wrapper */}
          <div className="aspect-[16/9] w-full overflow-hidden">
            <img
              src={image.urls?.regular || image.fullUrl}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* REACTIONS */}
          <div className="flex flex-wrap gap-3 mb-6">
            {REACTIONS.map(({ key, icon: Icon }) => (
              <button
                key={key}
                onClick={() => onToggleReaction(key)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm border transition ${
                  userHasReacted(key)
                    ? "bg-black text-white border-black"
                    : "bg-gray-100 hover:bg-gray-200"
                }`}
              >
                <Icon className="w-4 h-4" />
                {reactions[key] || 0}
              </button>
            ))}
          </div>

          {/* COMMENTS */}
          <h3 className="font-semibold mb-4 text-gray-900">Comments</h3>

          <div className="space-y-3 max-h-64 overflow-y-auto mb-6 pr-1">
            {comments.map((c) => (
              <div
                key={c.id}
                className="bg-gray-100 p-4 rounded-xl animate-fade-in"
              >
                <p className="text-sm text-gray-800">{c.text}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {formatDistanceToNow(new Date(c.createdAt), {
                    addSuffix: true,
                  })}
                </p>
              </div>
            ))}
          </div>

          {/* COMMENT INPUT */}
          <div className="flex gap-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              placeholder="Write a comment..."
              className="flex-1 border rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-black"
            />
            <button
              onClick={submit}
              className="flex items-center justify-center px-4 rounded-xl bg-black text-white hover:bg-gray-900 transition"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
