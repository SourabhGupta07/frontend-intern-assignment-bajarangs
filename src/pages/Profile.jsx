import { useEffect, useState } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext";

const Profile = () => {
  const { user, fetchProfile } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetchProfile();
    setName(user?.name || "");
  }, []);

  const updateProfile = async (e) => {
    e.preventDefault();
    setMsg("");

    try {
      await API.put("/users/me", { name, password: password || undefined });
      setMsg("Profile updated successfully!");
      fetchProfile();
      setPassword("");
    } catch (err) {
      setMsg("Failed to update profile.");
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-gray-800 p-8 text-white rounded-xl shadow-lg mt-10">
      <h2 className="text-3xl font-bold mb-6 text-center">My Profile</h2>

      {msg && <p className="text-center text-green-400 mb-4">{msg}</p>}

      <form className="space-y-4" onSubmit={updateProfile}>
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input
            className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </div>

        <div>
          <label className="block text-sm mb-1">Email</label>
          <input
            disabled
            className="w-full px-3 py-2 rounded bg-gray-600 border border-gray-500 cursor-not-allowed"
            value={user?.email}
          />
        </div>

        <div>
          <label className="block text-sm mb-1">New Password</label>
          <input
            type="password"
            className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Leave empty to keep same"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 py-2 rounded-lg font-semibold transition"
        >
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default Profile;
