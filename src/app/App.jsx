import { useState } from "react";
import Header from "../components/Header";
import Gallery from "../components/Gallery";
import Favorites from "../pages/Favorites";

export default function App() {
  const [tab, setTab] = useState("gallery");

  return (
    <div className="min-h-screen bg-gray-100">
      <Header tab={tab} setTab={setTab} />

      {/* FULL WIDTH CONTENT */}
      <main className="px-6 py-6">
        {tab === "gallery" && <Gallery />}
        {tab === "favorites" && <Favorites />}
      </main>
    </div>
  );
}
