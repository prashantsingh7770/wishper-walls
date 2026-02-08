// AuthContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import api from "../api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [access, setAccess] = useState(localStorage.getItem("accessToken"));
  const [refresh, setRefresh] = useState(localStorage.getItem("refreshToken"));

  // login-> save tokens in localstorage and state
  const login = (tokens) => {
    localStorage.setItem("accessToken", tokens.access);
    localStorage.setItem("refreshToken", tokens.refresh);
    setAccess(tokens.access);
    setRefresh(tokens.refresh);
  };

  // logout-> clear everything
  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setAccess(null);
    setRefresh(null);
    // setUser(null);
  };

  // ask backend for a new access token
  const refreshToken = async () => {
    if (!refresh) return logout();

    // console.log("🟡 Sending refresh token to backend:", refresh);

    try {
      const res = await api.post("/refresh", { refreshToken: refresh });
      // store new access token
      localStorage.setItem("accessToken", res.data.accessToken);
      setAccess(res.data.accessToken);
      // console.log("backend refresh res",res.data);
      return res.data.accessToken; // imp for retry req
    } catch (error) {
      console.error("Refresh failed", error);
      console.error("❌ Refresh failed ->", error.response?.data || error.message);
      logout();
      throw error;
    }
  }

// Res Interceptor runs after every res received
useEffect(()=>{
  const interceptor=api.interceptors.response.use(
    (response)=>response, // pass successful responses through
    async (error)=>{
      const originalReq=error.config;

      // dont refresh on login or refresh endpoint to prevent infinite loop of post req
      if(originalReq.url.includes("/login") || originalReq.url.includes("/refresh")){
        return Promise.reject(error);
      }

      // if got 401 and haven't retried yet
      if((error.response?.status===401 || error.response?.status===403) && !originalReq._retry){ // on first try originalReq._retry is undefined and then we attach it in next line on first time 401
        originalReq._retry=true; // mark it so we dont loop forever

        try {
          // call refresh function
          const newAccessToken=await refreshToken();

          // update the failed request with new token
          originalReq.headers["Authorization"]=`Bearer ${newAccessToken}`;

          // retry the original req with updated header token
          return api(originalReq);
        } catch (error) {
          // refresh failed->logout
          console.error("refresh failed 89");
          logout();
          return Promise.reject(error);
        }
      }

      // for other errors just reject
      return Promise.reject(error);
    }
  );

  // cleanup interceptor when component unmount
  return()=>{
    api.interceptors.response.eject(interceptor);
  };

},[refresh]); // it also help in cleanup as everytime useEffect re-run on refresh change

  // validate on mount so if expired access but refresh is not expired then generate new access token
  useEffect(()=>{
    const initAuth=async()=>{
      if(!refresh){
        logout();
        return;
      }
      try {
        await refreshToken(); // will update access or logout if fails
      } catch {
        logout();
      }
    };
    initAuth();
  },[]);

  return <AuthContext.Provider value={{ access,refresh,login,logout,refreshToken}}>
    {children}
  </AuthContext.Provider>;
};

// Custom hook
export const useAuth=()=>{
  return useContext(AuthContext);
}
