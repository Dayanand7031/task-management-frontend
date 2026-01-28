import { useState, useEffect } from "react";

export default function TaskForm({ initialData = {}, onSubmit, loading }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    status: "pending",
    due_date: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setForm({
        title: initialData.title || "",
        description: initialData.description || "",
        status: initialData.status || "pending",
        due_date: initialData.due_date || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    setError("");
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submit = (e) => {
    e.preventDefault();
    if (loading) return;

    if (!form.title.trim()) return setError("Title is required");
    if (form.description.trim().length < 5)
      return setError("Description must be at least 5 characters");
    if (!form.due_date) return setError("Due date is required");

    onSubmit(form);
  };

  return (
    <form onSubmit={submit} className="max-w-md mx-auto bg-white p-6 shadow rounded">
      <h2 className="text-lg font-bold mb-4">
        {initialData?.id ? "Edit Task" : "Add Task"}
      </h2>

      {error && <p className="text-red-500 mb-2">{error}</p>}

      <input
        className="input"
        name="title"
        placeholder="Title"
        value={form.title}
        onChange={handleChange}
        required
      />

      <textarea
        className="input"
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        required
      />

      <select
        className="input"
        name="status"
        value={form.status}
        onChange={handleChange}
      >
        <option value="pending">Pending</option>
        <option value="progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>

      <input
        className="input"
        type="date"
        name="due_date"
        value={form.due_date}
        min={new Date().toISOString().split("T")[0]} // 👈 no past date
        onChange={handleChange}
        required
      />

      <button disabled={loading} className="btn">
        {loading ? "Saving..." : "Save Task"}
      </button>
    </form>
  );
}
