// Explore.jsx
import "leaflet/dist/leaflet.css";
import "react-leaflet-markercluster/styles";
import { MdCancel } from "react-icons/md";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import MarkerClusterGroup from "react-leaflet-markercluster";
import { Icon } from "leaflet";
import markerIcon from "../assets/marker-icon.png";
import { useLocation, useNavigate } from "react-router";
import { useWhispers } from "../contexts/WhisperContext";
import { useEffect } from "react";
import { DivIcon } from "leaflet";
import { useUser } from "../contexts/UserContext";

// function to fly to location
function FlyToLocation({ target }) {
  const map = useMap();
  useEffect(() => {
    if (target) {
      map.flyTo(target, 16, { duration: 5 });
    }
  }, [target, map]);
  return null;
}

// helper to create tailwind-styled emoji marker
const makeEmojiIcon = (emoji) =>
  new DivIcon({
    className: "", // don’t let leaflet inject extra class
    html: `<div class="flex items-center justify-center text-[28px] leading-[32px] text-center">${emoji}</div>`,
    iconSize: [38, 38],
    iconAnchor: [19, 38],
    popupAnchor: [0, -38],
  });

const moodIcons = {
  happy: makeEmojiIcon("😊"),
  sad: makeEmojiIcon("😢"),
  love: makeEmojiIcon("❤️"),
  friendship: makeEmojiIcon("🤝"),
  mystery: null,
  // mystery: makeEmojiIcon("✨"),
};

const Explore = () => {
  // comes from context
  const { whispers } = useWhispers();
  const { user, loading } = useUser();

  const navigate = useNavigate();
  const location = useLocation();
  const target = location.state?.target; // [lat,lng] if passed

  // sample markers
  const markers = [
    {
      geocode: [28.615, 77.21],
      mood: "happy",
      popup: "Fun vibes near Connaught Place",
    },
    { geocode: [28.612, 77.205], mood: "love", popup: "Historic India Gate" },
    {
      geocode: [28.617, 77.22],
      mood: "friendship",
      popup: "Meet new friends here!",
    },
  ];

  const customIcon = new Icon({
    iconUrl: markerIcon,
    iconSize: [38, 38],
    iconAnchor: [19, 38],
    popupAnchor: [0, -38],
  });

  // target from homepage
  const targetHome = location.state?.target; // [lat,lng] if passed
  const targetPopup = location.state?.popup; // popup text if passed

  return (
    <div className="relative flex-1 h-screen w-full">
      {/* Cancel button example */}
      <button
        className="absolute top-4 right-4 z-[1000] bg-white p-2 rounded-full shadow-md hover:bg-gray-100 "
        onClick={() => {
          if (!loading) {
            if (user) {
              navigate("/create");
            } else {
              navigate("/");
            }
          }
        }}
      >
        <MdCancel size={24} className="text-red-500" />
      </button>

      <MapContainer
        center={[28.6139, 77.2088]}
        zoom={13}
        className="h-full w-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* fly to target location if available */}
        {target && <FlyToLocation target={target} />}

        <MarkerClusterGroup>
          {/* sample marker */}
          {markers.map((marker, idx) => (
            <Marker
              key={idx}
              position={marker.geocode}
              icon={moodIcons[marker.mood] || customIcon}
            >
              <Popup>{marker.popup}</Popup>
            </Marker>
          ))}

          {/* whisper msg */}
          {whispers.map((whisper, idx) => (
            <Marker
              key={`whisper-${idx}`}
              position={[whisper.lat, whisper.lng]}
              icon={moodIcons[whisper.mood] || customIcon}
            >
              <Popup>{whisper.popup}</Popup>
            </Marker>
          ))}

          {targetHome && (
            <Marker position={target} icon={customIcon}>
              <Popup>{targetPopup || "Selected Whisper"}</Popup>
            </Marker>
          )}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
};

export default Explore;
