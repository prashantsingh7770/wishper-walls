// WhisperContext.jsx
import { createContext, useState, useContext, useEffect } from "react";
import { useAuth } from "./AuthContext";
import { useUser } from "./UserContext.jsx";
import api from "../api.js";

const WhisperContext = createContext();

export const WhisperProvider = ({ children }) => {
  const [whispers, setWhispers] = useState([]);

  const { access } = useAuth(); // to get access token from auth context
  const { user } = useUser();

  const logAxiosError = (context, error) => {
    console.group(`WhisperContext Error: ${context}`);

    if (error.response) {
      // server responded with status code outside 2XX
      console.error("Status:", error.response.status);
      console.error("Data: ", error.response.data);
      console.error("Headers: ", error.response.headers);
    } else if (error.request) {
      // req made but no res
      console.error("Error msg: ", error.message);
    } else {
      // Error setting up req
      console.error("Error msg: ", error.message);
    }
    console.error("Full Error Object: ", error);
    console.groupEnd();
  };

  // helper to strip expired whispers
  const cleanWhispers = (list) =>
    list.filter((w) => !w.expiringAt || new Date(w.expiringAt) > new Date());

  // fetch only when explicitly called & when user exists
  const fetchWhispers = async () => {
    if (!access || !user) return; // no token or user not logged in -> skip fetch

    try {
      const res = await api.get("/user-notes");

      // Ensure we pull the actual array
      const notes = res.data.notes || [];

      // Normalize backend response -> frontend format
      const mapped = notes.map((note) => ({
        popup: note.note,
        lat: note.latitude,
        lng: note.longitude,
        time: note.createdAt,
        _id: note._id,
        mood: note.mood || "mystery",
        lifespan: note.expiredChoice || "forever",
        expiringAt: note.expiringAt || null,
        userName: note.userName,
      }));

      setWhispers(cleanWhispers(mapped));
    } catch (error) {
      logAxiosError("Fetch whispers", error);
    }
  };

  // Automatically fetch whispers whenever user status changes
  useEffect(() => {
    if (!user) {
      setWhispers([]); // reset when logged out
      return;
    }
    fetchWhispers();
  }, [user]); // re-run whenever user changes

  // add whisper (POST to backend)
  const addWhisper = async (whisper) => {
    if (!access || !user) return;

    try {
      const res = await api.post("/note", {
        note: whisper.popup,
        mood: whisper.mood || "mystery",
        latitude: whisper.lat,
        longitude: whisper.lng,
        expiredChoice: whisper.lifespan || "forever",
      });

      const newNote = res.data;
      // console.log(newNote);

      // map backend { latitude, longitude } -> frontend { lat, lng }
      const newWhisper = {
        popup: newNote.data.note,
        lat: newNote.data.latitude,
        lng: newNote.data.longitude,
        time: newNote.data.createdAt,
        _id: newNote.data._id, // keep backend id
        mood: newNote.data.mood || "mystery",
        lifespan: newNote.data.expiredChoice || "forever",
        expiringAt: newNote.data.expiringAt || null,
        userName: newNote.data.userName,
      };
      setWhispers((prev) => cleanWhispers([...prev, newWhisper]));
    } catch (error) {
      logAxiosError("Add whisper", error);
    }
  };

  // to delete whisper
  const deleteWhisper = async (deleteIndex) => {
    if (!access || !user) return;

    const noteId = whispers[deleteIndex]?._id; // get backend id

    try {
      await api.delete(`/note/${noteId}`);

      // remove from state locally
      setWhispers((prev) => prev.filter((_, index) => index !== deleteIndex));
    } catch (error) {
      logAxiosError("Delete whisper", error);
    }
  };

  // to update whisper
  const updateWhisper = async (updateIndex, newWhisper) => {
    if (!access || !user) return;

    const noteId = whispers[updateIndex]._id; // backend id
    try {
      const res = await api.put(`/note/${noteId}`, {
        note: newWhisper.popup,
        // latitude: newWhisper.lat,
        // longitude: newWhisper.lng,
        mood: newWhisper.mood,
        expiredChoice: newWhisper.lifespan || "forever",
      });

      const updatedNote = res.data;

      // update local state
      const updatedWhisper = {
        popup: updatedNote.data.note,
        lat: updatedNote.data.latitude,
        lng: updatedNote.data.longitude,
        time: updatedNote.data.updatedAt,
        _id: updatedNote.data._id,
        mood: updatedNote.data.mood || "mystery",
        lifespan: updatedNote.data.expiredChoice || "forever",
        expiringAt: updatedNote.data.expiringAt || null,
        userName: updatedNote.data.userName,
      };
      
      setWhispers((prev) =>
        cleanWhispers(
          prev.map((w, index) => (index === updateIndex ? updatedWhisper : w))
        )
      );
    } catch (error) {
      logAxiosError("Update whisper", error);
    }
  };

  return (
    <WhisperContext.Provider
      value={{ whispers, addWhisper, deleteWhisper, updateWhisper }}
    >
      {children}
    </WhisperContext.Provider>
  );
};

// Custom hook (encapsulation)
export const useWhispers = () => {
  return useContext(WhisperContext);
};
