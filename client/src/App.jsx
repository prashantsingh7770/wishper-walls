// App.jsx
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import "./index.css";
import Home from "./pages/Home";
import Auth from "./pages/Auth";
import NotFound from "./pages/NotFound";
import Explore from "./pages/Explore";
import LeaveWhisper from "./pages/LeaveWhisper";
import { WhisperProvider } from "./contexts/WhisperContext";
import Navbar from "./components/Navbar";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Account from "./pages/Account";
import { UserProvider } from "./contexts/UserContext";

function App() {
  function Logout() {
    localStorage.clear();
    return <Navigate to="/auth" />;
  }

  function SignUpAndLogout() {
    localStorage.clear();
    return <SignUp />;
  }

  return (
    <AuthProvider>
      <UserProvider>
        <WhisperProvider>
          <BrowserRouter>
            <Navbar /> {/* ✅ Navbar shown on every page */}
            <div className="pt-16">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/logout" element={<Logout />} />
                <Route path="/explore" element={<Explore />} />
                <Route
                  path="/create"
                  element={
                    <ProtectedRoute>
                      <LeaveWhisper />
                    </ProtectedRoute>
                  }
                />
                <Route path="/account" element={<Account />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </BrowserRouter>
        </WhisperProvider>
      </UserProvider>
    </AuthProvider>
  );
}

export default App;