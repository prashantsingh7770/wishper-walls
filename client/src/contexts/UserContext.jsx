// UserContext.jsx
import { useState, useEffect, useContext, createContext } from "react";
import api from "../api.js";
import { useAuth } from "./AuthContext.jsx";

const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const {access}=useAuth();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // fetch user data on mount
  const fetchUser = async () => {
    if(!access){
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const res = await api.get("/user");
      setUser(res.data.user);
    } catch (error) {
      console.error("Fetch user failed:", error.response?.data?.message || error.message);
      setUser(null);
    }finally{
      setLoading(false);
    }
  };

  // fetch user data on mount
  useEffect(() => {
    fetchUser();
  }, [access]);

  // update user data
  const updateUser = async (data) => {
    try {
      const res = await api.put("/user",data);
      setUser(res.data.user);
      return res.data.user;
    } catch (error) {
      console.error(
        "Failed to update user: ",
        error.response?.data?.message || error.message
      );
      throw error;
    }
  };

  // delete user account
  const deleteUser = async () => {
    try {
      await api.delete("/user");
      setUser(null);
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      return true;
    } catch (error) {
      console.error("Failed to delete user:", error.response?.data?.message || error.message);
      throw error;
    }
  };

  return (
    <UserContext.Provider value={{ user, loading , updateUser, deleteUser }}>
      {children}
    </UserContext.Provider>
  );
};

// custom hook
export const useUser = () => {
  return useContext(UserContext);
};
