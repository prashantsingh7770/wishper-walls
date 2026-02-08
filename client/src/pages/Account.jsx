// Account.jsx
import { useState, useEffect } from "react";
import { useUser } from "../contexts/UserContext";
import { useNavigate } from "react-router-dom";

const Account = () => {
  const { user, loading, updateUser, deleteUser } = useUser();

  // local states for form input
  const [name, setName] = useState(user?.name || "");
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    if (!user && !loading) {
      navigate("/auth", { replace: true });
    }
  }, [user, loading, navigate]);

  const handleNameUpdate = async () => {
    if (!name.trim()) return alert("Name can not be empty");
    try {
      await updateUser({ name });
      alert("Name updated");
    } catch (error) {
      console.error(error.response?.data?.message || "Failed to update name");
    }
  };

  const handlePasswordUpdate = async () => {
    if (!oldPassword || !newPassword) return alert("Fill both password fields");

    try {
      await updateUser({ oldPassword, newPassword });
      setOldPassword("");
      setNewPassword("");
      alert("Password updated");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to update password");
    }
  };

  const handleDeleteAccount = async () => {
    if (!window.confirm("Are you sure you want to delete your account?"))
      return;

    try {
      await deleteUser();
      alert("user deleted");
      navigate("/", { replace: true });
    } catch (error) {
      alert(error.response?.data?.message || "Failed to delete account");
    }
  };

  return (
    <div className="max-w-3xl mx-auto p-8 text-gray-200">
      <h1 className="text-2xl font-bold mb-6 text-gray-500">
        Account Settings
      </h1>

      {/* Profile Card */}
      <div className="bg-[#2f3136] rounded-xl p-6 mb-6 shadow">
        <h2 className="text-lg font-semibold mb-4">Profile Info</h2>
        <div className="space-y-2">
          <p>
            <span className="font-semibold text-gray-400">Name : </span>
            {user?.name}
          </p>
          <p>
            <span className="font-semibold text-gray-400">Email : </span>
            {user?.email}
          </p>
        </div>
      </div>

      {/* Edit Name */}
      <div className="bg-[#2f3136] rounded-xl p-6 mb-6 shadow">
        <h2 className="text-lg font-semibold mb-4">Edit name</h2>
        <div className="flex gap-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 p-2 rounded bg-[#202225] border border-gray-700 focus:outline-none focus:border-indigo-500"
            placeholder="Enter new name"
          />
          <button
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded text-white font-medium"
            onClick={handleNameUpdate}
          >
            Save Name
          </button>
        </div>
      </div>

      {/* Change Password */}
      <div className="bg-[#2f3136] rounded-xl p-6 mb-6 shadow">
        <h2 className="text-lg font-semibold mb-4">Edit Password</h2>
        <div className="space-y-3">
          <input
            type="password"
            value={oldPassword}
            onChange={(e) => setOldPassword(e.target.value)}
            className="w-full p-2 rounded bg-[#202225] border border-gray-700 focus:outline-none focus:border-indigo-500"
            placeholder="Enter Old password"
          />
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="w-full p-2 rounded bg-[#202225] border border-gray-700 focus:outline-none focus:border-indigo-500"
            placeholder="Enter New Password"
          />
          <button
            className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 rounded text-white font-medium"
            onClick={handlePasswordUpdate}
          >
            Change Password
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-[#2f3136] rounded-xl p-6 shadow">
        <h2 className="text-lg font-semibold mb-4 text-red-400">Danger Zone</h2>
        <button
          className="w-full py-2 bg-red-600 hover:bg-red-500 rounded text-white font-semibold"
          onClick={handleDeleteAccount}
        >
          Delete Account
        </button>
      </div>
    </div>
  );
};

export default Account;
