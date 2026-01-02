import { useState } from "react";
import ImageCard from "../components/ImageCard";
import ImageModal from "../components/ImageModal";
import { db, id } from "../db/instant";
import { useUserStore } from "../store/user.store";

export default function Favorites() {
  const { user } = useUserStore();
  const userId = user.name;

  const { data } = db.useQuery({ favorites: {}, reactions: {}, comments: {} });
  const [selected, setSelected] = useState(null);

  if (!data) return null;

  const favs = Object.values(data.favorites || {}).filter(
    (f) => f.userId === userId
  );

  const reactionsFor = (id) => {
    const grouped = {};
    Object.values(data.reactions || {})
      .filter((r) => r.unsplashId === id)
      .forEach((r) => (grouped[r.emoji] = (grouped[r.emoji] || 0) + 1));
    return grouped;
  };

  const hasReacted = (id, emoji) =>
    Object.values(data.reactions || {}).some(
      (r) => r.unsplashId === id && r.userId === userId && r.emoji === emoji
    );

  const toggleReaction = (idImg, emoji) => {
    const existing = Object.values(data.reactions || {}).find(
      (r) => r.unsplashId === idImg && r.userId === userId && r.emoji === emoji
    );
    existing
      ? db.transact(db.tx.reactions[existing.id].delete())
      : db.transact(
          db.tx.reactions[id()].update({
            unsplashId: idImg,
            userId,
            emoji,
            createdAt: Date.now(),
          })
        );
  };

  const addComment = (idImg, text) =>
    db.transact(
      db.tx.comments[id()].update({
        unsplashId: idImg,
        userId,
        text,
        createdAt: Date.now(),
      })
    );

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Your Favorites</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {favs.map((f) => {
          const img = {
            id: f.unsplashId,
            urls: { small: f.imageUrl, regular: f.fullUrl },
          };
          return (
            <ImageCard
              key={f.id}
              image={img}
              onClick={setSelected}
              reactions={reactionsFor(img.id)}
              userHasReacted={(e) => hasReacted(img.id, e)}
              onReact={(e) => toggleReaction(img.id, e)}
            />
          );
        })}
      </div>

      {selected && (
        <ImageModal
          image={selected}
          reactions={reactionsFor(selected.id)}
          userHasReacted={(e) => hasReacted(selected.id, e)}
          onToggleReaction={(e) => toggleReaction(selected.id, e)}
          comments={Object.values(data.comments || {}).filter(
            (c) => c.unsplashId === selected.id
          )}
          onAddComment={addComment}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
