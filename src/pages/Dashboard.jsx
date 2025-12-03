import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { logout } = useAuth();

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <button
          onClick={logout}
          className="bg-red-600 px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      <div className="flex gap-4">
        <Link to="/profile" className="bg-blue-600 px-4 py-2 rounded">Profile</Link>
        <Link to="/tasks" className="bg-green-600 px-4 py-2 rounded">Tasks</Link>
      </div>
    </div>
  );
};

export default Dashboard;

