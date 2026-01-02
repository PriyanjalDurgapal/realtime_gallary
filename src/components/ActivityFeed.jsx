import { db } from "../db/instant";
import { useUserStore } from "../store/user.store";
import { formatDistanceToNow } from "date-fns";
import { MessageSquare } from "lucide-react";

const colorClasses = {
  red: "text-red-600",
  blue: "text-blue-600",
  green: "text-green-600",
  purple: "text-purple-600",
  pink: "text-pink-600",
  indigo: "text-indigo-600",
  yellow: "text-yellow-600",
  teal: "text-teal-600",
};

export default function ActivityFeed() {
  const { user } = useUserStore();
  const { data } = db.useQuery({ reactions: {}, comments: {} });

  if (!data) return <p className="text-gray-500">Loading feed...</p>;

  const activities = [
    ...Object.values(data.reactions || {}).map((r) => ({
      type: "reaction",
      ...r,
      timestamp: r.createdAt,
    })),
    ...Object.values(data.comments || {}).map((c) => ({
      type: "comment",
      ...c,
      timestamp: c.createdAt,
    })),
  ];

  activities.sort((a, b) => b.timestamp - a.timestamp);

  return (
    <div className="space-y-4 h-full">
      <h3 className="font-semibold text-lg flex items-center gap-2 sticky top-0 bg-gray-100 py-5 px-5 z-10">
        <MessageSquare className="w-5 h-5" />
        Live Activity Feed
      </h3>

      {activities.length === 0 && (
        <p className="text-gray-500">No activity yet</p>
      )}

      {activities.map((act, i) => (
        <div
          key={i}
          className="bg-white p-4 rounded-xl shadow-sm hover:shadow-md transition animate-fade-in"
        >
          <p className="text-sm">
            <span
              className={`font-medium ${
                colorClasses[user.color] || "text-gray-700"
              }`}
            >
              {act.userId}
            </span>{" "}
            {act.type === "reaction" ? (
              <>
                reacted <span className="text-xl mx-1">{act.emoji}</span>
              </>
            ) : (
              <>
                commented: <span className="italic">"{act.text}"</span>
              </>
            )}
          </p>
          <p className="text-xs text-gray-500 mt-1">
            {formatDistanceToNow(new Date(act.timestamp), { addSuffix: true })}
          </p>
        </div>
      ))}
    </div>
  );
}
