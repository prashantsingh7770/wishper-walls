// Home.jsx
import { useEffect, useState } from "react";
import WhisperCard from "./WhisperCard";
import api from "../api";

const Home = () => {
  const [whispers, setWhispers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [langitude, setLangitude] = useState(0);
  const [latitude, setLatitude] = useState(0);

  useEffect(() => {
    const fetchWhispers = async () => {
      try {
        const { data }=await api.get("/all-notes");
        // console.log(data);

        // normalize notes
        const normalized=data.notes.map(note=>({
          ...note,
          lat: note.latitude,
          lng: note.longitude,
          popup: note.note,
        }));

        setWhispers(normalized);
        setLangitude(data.langitude);
        setLatitude(data.latitude);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchWhispers();
  }, []); // The empty array [] means this effect runs once when the component mounts

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-400 via-pink-500 to-red-500 font-sans p-4 sm:p-6">
      {/* Header */}
      <header className="flex justify-between items-center max-w-4xl mx-auto mb-8">
        <div className="flex items-center space-x-2 sm:space-x-4"></div>
      </header>

      {/* Whispers Feed */}
      <main className="max-w-md mx-auto">
        <div className="flex flex-col gap-6">
          {loading && (
            <p className="text-white text-center text-lg">
              Loading whispers...
            </p>
          )}
          {error && (
            <p className="text-red-300 text-center text-lg">Error: {error}</p>
          )}
          {!loading &&
            !error &&
            whispers.map((whisper) => (
              <WhisperCard key={whisper._id} whisper={whisper} />
            ))}
        </div>
      </main>
    </div>
  );
};

export default Home;