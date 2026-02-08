// LeaveWhisper.jsx
import { useState } from "react";
import { useWhispers } from "../contexts/WhisperContext";
import { useNavigate } from "react-router";
import { FiTrash2, FiMapPin, FiEdit2 } from "react-icons/fi";

const LeaveWhisper = () => {
  const [text, setText] = useState("");
  const [editIndex, setEditIndex] = useState(null);
  const [mood, setMood] = useState("mystery");
  const [lifespan, setLifespan] = useState("forever");

  // context function
  const { addWhisper, whispers, deleteWhisper, updateWhisper } = useWhispers();

  // initialise navigate
  const navigate = useNavigate();

  // map mood icon with mood
  const moodEmojis = {
    happy: "😊",
    sad: "😢",
    love: "❤️",
    friendship: "🤝",
    mystery: "✨",
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude, longitude } = pos.coords;

        // console.log("submitting whisper:", text); // ✅ Debug
        const whisper = {
          popup: text,
          lat: latitude,
          lng: longitude,
          time: new Date().toISOString(),
          mood,
          lifespan,
        };
        if (editIndex === null) {
          addWhisper(whisper);
        } else {
          updateWhisper(editIndex, whisper);
          setEditIndex(null);
        }
        // after submit
        setText("");
        setMood("mystery");
        setLifespan("forever");
        // fly to the newly created/updated whisper
        navigate("/explore", { state: { target: [latitude, longitude] } });
      },
      (err) => {
        console.error("Geo error:", err.code, err.message);
      }
    );
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-indigo-100 via-white to-indigo-200 p-6">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-lg flex flex-col gap-4"
      >
        <textarea
          className="border border-gray-300 rounded-xl p-4 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none"
          rows="4"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="✨ Whisper your thoughts to this place..."
        />

        {/* Mood selector */}
        <select
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          className="border border-gray-300 rounded-xl p-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="happy">😊 Happy</option>
          <option value="sad">😢 Sad</option>
          <option value="love">❤️ Love</option>
          <option value="friendship">🤝 Friendship</option>
          <option value="mystery">✨ Mystery</option>
        </select>

        {/* Lifespan selector */}
        <select
          value={lifespan}
          onChange={(e) => setLifespan(e.target.value)}
          className="border border-gray-300 rounded-xl p-2 text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="1day">1 Day</option>
          <option value="1month">1 Month</option>
          <option value="6months">6 Months</option>
          <option value="1year">1 Year</option>
          <option value="forever">Forever</option>
        </select>

        <button
          type="submit"
          className="w-full py-3 font-semibold text-white rounded-xl shadow-md bg-gradient-to-r from-blue-500 to-indigo-500 hover:opacity-90 transition"
        >
          {editIndex === null ? "Leave Whisper" : "Update Whisper"}
        </button>
      </form>

      {/* Show all whispers */}

      <div className="mt-8 w-full max-w-lg space-y-4">
        <h2 className="text-lg font-semibold text-gray-700">🌌 All Whispers</h2>
        {whispers.length === 0 ? (
          <p className="text-gray-500 italic">No whispers yet....</p>
        ) : (
          whispers.map((w, index) => (
            <div
              key={index}
              className="bg-white p-4 pb-10 rounded-xl shadow-md border border-gray-200 relative"
            >
              {/* Whisper msg */}
              <p className="text-gray-700">{w.popup}</p>

              {/* Mood */}
              <span className="absolute top-2 right-2 text-sm text-gray-600">
                {moodEmojis[w.mood] || "✨"} {w.mood}
              </span>

              <span className="absolute bottom-2 left-2 text-xs text-gray-400">
                📍 {w.lat.toFixed(2)}, {w.lng.toFixed(2)} |{" "}
                {new Date(w.time).toLocaleString()}
                {w.lifespan !== "forever" && w.expiringAt
                  ? ` | ⏰ Expires ${new Date(
                      w.expiringAt
                    ).toLocaleDateString()}`
                  : " | ♾️ Forever"}
              </span>

              {/* View on Map button */}
              <button
                onClick={() =>
                  navigate("/explore", { state: { target: [w.lat, w.lng] } })
                }
                className="absolute bottom-2 right-20 text-green-500 hover:text-green-700"
              >
                <FiMapPin size={16} />
              </button>

              {/* Edit button */}
              <button
                onClick={() => {
                  setText(w.popup); // preload old popup text
                  setEditIndex(index); // mark which whisper is being edited
                }}
                className="absolute bottom-2 right-10 text-blue-500 hover:text-blue-700"
              >
                <FiEdit2 size={16} />
              </button>

              {/* Delete button */}
              <button
                onClick={() => {
                  if (confirm("Are you sure you want to delete this whisper?"))
                    deleteWhisper(index);
                }}
                className="absolute bottom-2 right-2 text-red-500 hover:text-red-700"
              >
                <FiTrash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default LeaveWhisper;
