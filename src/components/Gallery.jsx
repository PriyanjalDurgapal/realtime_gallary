import { useEffect, useState } from "react";
import axios from "axios";
import { RefreshCw, Plus } from "lucide-react";
import ImageCard from "./ImageCard";
import ImageModal from "./ImageModal";
import ActivityFeed from "./ActivityFeed";
import Toast from "./Toast";
import { db, id } from "../db/instant";
import { useUserStore } from "../store/user.store";

const URL = "https://api.unsplash.com/photos/random";

export default function Gallery() {
  const [images, setImages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showToast, setShowToast] = useState(false);

  const { user } = useUserStore();
  const userId = user.name;

  const { data } = db.useQuery({ reactions: {}, favorites: {}, comments: {} });

  const fetchImages = async (append = false) => {
    setLoading(true);
    const res = await axios.get(URL, {
      params: {
        count: 15,
        client_id: import.meta.env.VITE_UNSPLASH_ACCESS_KEY,
      },
    });
    setImages((p) => (append ? [...p, ...res.data] : res.data));
    setLoading(false);
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const reactionsFor = (id) => {
    const grouped = {};
    Object.values(data?.reactions || {})
      .filter((r) => r.unsplashId === id)
      .forEach((r) => (grouped[r.emoji] = (grouped[r.emoji] || 0) + 1));
    return grouped;
  };

  const hasReacted = (id, emoji) =>
    Object.values(data?.reactions || {}).some(
      (r) => r.unsplashId === id && r.userId === userId && r.emoji === emoji
    );

  const toggleReaction = (idImg, emoji) => {
    const existing = Object.values(data?.reactions || {}).find(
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

  const toggleFavorite = (img) => {
    const existing = Object.values(data?.favorites || {}).find(
      (f) => f.unsplashId === img.id && f.userId === userId
    );

    if (existing) {
      db.transact(db.tx.favorites[existing.id].delete());
    } else {
      db.transact(
        db.tx.favorites[id()].update({
          unsplashId: img.id,
          userId,
          imageUrl: img.urls.small,
          fullUrl: img.urls.regular,
        })
      );

      setShowToast(true);
      setTimeout(() => setShowToast(false), 2500);
    }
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
    <>
      <div className="h-[calc(100vh-120px)] grid grid-cols-12 gap-6">
        {/* LEFT — GALLERY */}
        <div className="col-span-9 flex flex-col overflow-hidden rounded-2xl bg-gray-50">
          <div className="flex justify-center gap-4 px-6 py-4 bg-gray-100">
            <button
              onClick={() => fetchImages()}
              className="flex items-center gap-2 px-6 py-2 rounded-full bg-white shadow hover:shadow-md transition active:scale-95"
            >
              <RefreshCw className="w-4 h-4" />
              Refresh
            </button>

            <button
              onClick={() => fetchImages(true)}
              className="flex items-center gap-2 px-6 py-2 rounded-full bg-black text-white shadow hover:bg-gray-900 transition active:scale-95"
            >
              <Plus className="w-4 h-4" />
              Load more
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 bg-gray-700">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-6">
              {images.map((img) => (
                <ImageCard
                  key={img.id}
                  image={img}
                  onClick={setSelected}
                  reactions={reactionsFor(img.id)}
                  userHasReacted={(e) => hasReacted(img.id, e)}
                  onReact={(e) => toggleReaction(img.id, e)}
                  onFavorite={toggleFavorite}
                />
              ))}
            </div>

            {loading && (
              <p className="text-center mt-6 text-gray-300 animate-pulse">
                Loading...
              </p>
            )}
          </div>
        </div>

        {/* RIGHT — ACTIVITY FEED */}
        <div className="col-span-3 flex flex-col overflow-hidden rounded-2xl bg-gray-100">
          <div className="flex-1 overflow-y-auto p-4">
            <ActivityFeed />
          </div>
        </div>

        {selected && (
          <ImageModal
            image={selected}
            reactions={reactionsFor(selected.id)}
            userHasReacted={(e) => hasReacted(selected.id, e)}
            onToggleReaction={(e) => toggleReaction(selected.id, e)}
            comments={Object.values(data?.comments || {}).filter(
              (c) => c.unsplashId === selected.id
            )}
            onAddComment={addComment}
            onClose={() => setSelected(null)}
          />
        )}
      </div>

      <Toast show={showToast} message="Image added to favorites" />
    </>
  );
}
