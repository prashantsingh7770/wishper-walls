// WhisperCard.jsx
import { FiMapPin } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

// SVG Icon for the user avatar
const UserIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6 text-white"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
    />
  </svg>
);

// SVG Icon for the reply button
const ReplyIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    className="h-6 w-6 text-white/80 group-hover:text-white transition-colors"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    strokeWidth={2}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
    />
  </svg>
);

const WhisperCard = ({ whisper }) => {
  const navigate = useNavigate();
  return (
    // Main card container
    <div className="bg-white/20 backdrop-blur-lg rounded-2xl p-4 shadow-2xl shadow-black/30 border border-white/30">
      {/* Header Section */}
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-black/20 rounded-full flex items-center justify-center">
          <UserIcon />
        </div>
        <span className="font-heading font-bold uppercase tracking-widest text-xs text-white/80">
          {whisper.userName}
        </span>
      </div>

      {/* Content Section with a new border */}
      {/* CHANGE 1: Added 'border' and 'border-white/20' classes */}
      <div className="bg-transparent rounded-xl p-3 my-3 min-h-[100px] border border-white/80">
        <p className="font-body text-xl text-white leading-relaxed">
          {whisper.note}
        </p>
      </div>

      {/* Action Section with the icon centered */}
      {/* CHANGE 2: Changed 'justify-start' to 'justify-center' */}
      <div className="flex justify-center">
        <button
          className="cursor-pointer group transform transition-transform hover:scale-110"
          onClick={() => {
            navigate("/explore", {
              state: {
                target: [
                  Number(whisper.latitude || whisper.lat),
                  Number(whisper.longitude || whisper.lng),
                ],
                popup: whisper.note, // pass popup too
              },
            });
          }}
        >
          <div className="p-2 rounded-full group-hover:bg-black/20 transition-colors">
            <FiMapPin size={16} />
          </div>
        </button>
      </div>
    </div>
  );
};

export default WhisperCard;
