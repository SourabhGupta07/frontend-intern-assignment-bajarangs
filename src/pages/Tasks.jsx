import { useEffect, useState } from "react";
import API from "../api/axios";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [form, setForm] = useState({ title: "", description: "", status: "pending" });
  const [editId, setEditId] = useState(null);
  const [filters, setFilters] = useState({ search: "", status: "all" });

  const loadTasks = async () => {
    const res = await API.get("/tasks", {
      params: {
        search: filters.search,
        status: filters.status !== "all" ? filters.status : undefined,
      },
    });
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, [filters]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title) return;

    if (editId) {
      await API.put(`/tasks/${editId}`, form);
    } else {
      await API.post("/tasks", form);
    }

    setForm({ title: "", description: "", status: "pending" });
    setEditId(null);
    loadTasks();
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this task?")) return;
    await API.delete(`/tasks/${id}`);
    loadTasks();
  };

  const handleEdit = (task) => {
    setEditId(task._id);
    setForm({
      title: task.title,
      description: task.description,
      status: task.status,
    });
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-4">

      <h1 className="text-3xl font-bold text-white mb-6 text-center">Tasks</h1>

      {/* FILTERS */}
      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Search..."
          className="flex-1 px-3 py-2 rounded bg-gray-700 text-white border border-gray-600"
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />

        <select
          className="px-3 py-2 rounded bg-gray-700 text-white border border-gray-600"
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* ADD/EDIT TASK FORM */}
      <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-xl shadow-lg mb-6 space-y-4 text-white">
        <h2 className="text-xl font-semibold">{editId ? "Edit Task" : "Add New Task"}</h2>

        <input
          className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600"
          placeholder="Task title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600"
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <select
          className="w-full px-3 py-2 rounded bg-gray-700 border border-gray-600"
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 py-2 rounded-lg font-semibold"
        >
          {editId ? "Update Task" : "Add Task"}
        </button>
      </form>

      {/* TASK LIST */}
      <div className="space-y-3">
        {tasks.map((task) => (
          <div key={task._id} className="bg-gray-800 text-white p-4 rounded-lg shadow-md flex justify-between">
            <div>
              <h3 className="text-lg font-semibold">{task.title}</h3>
              <p className="text-gray-300 text-sm">{task.description}</p>
              <span className="text-xs px-2 py-1 rounded bg-gray-700 mt-2 inline-block">{task.status}</span>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(task)}
                className="px-3 py-1 bg-yellow-500 hover:bg-yellow-600 rounded text-sm"
              >
                Edit
              </button>

              <button
                onClick={() => handleDelete(task._id)}
                className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}

        {tasks.length === 0 && (
          <p className="text-gray-400 text-center">No tasks found</p>
        )}
      </div>
    </div>
  );
};

export default Tasks;
