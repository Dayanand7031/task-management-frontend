import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getTasks, deleteTask } from "../api/taskApi";
import TaskCard from "../components/TaskCard";
import Loader from "../components/Loader";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [page, setPage] = useState(1);
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // ✅ SINGLE place to load tasks
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        setLoading(true);
        const data = await getTasks(page, status);
        setTasks(data.results);
        setCount(data.count);
      } finally {
        setLoading(false);
      }
    };

    fetchTasks();
  }, [page, status]);

  const totalPages = Math.ceil(count / 3);

  return (
    <>
      <Navbar />
      <div className="p-6">
        <div className="flex justify-between mb-4">
          <select
            className="border p-2 rounded"
            value={status}
            onChange={(e) => {
              setPage(1); // reset page on filter
              setStatus(e.target.value);
            }}
          >
            <option value="">All</option>
            <option value="pending">Pending</option>
            <option value="progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>

          <button onClick={() => navigate("/add")} className="btn">
            + Add Task
          </button>
        </div>

        {loading ? (
          <Loader />
        ) : tasks.length === 0 ? (
          <p className="text-center text-gray-500 mt-10">No tasks found</p>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onEdit={() => navigate(`/edit/${task.id}`)}
                  onDelete={async () => {
                        // remove from UI first (optimistic)
                        setTasks(prev => prev.filter(t => t.id !== task.id));

                        try {
                            await deleteTask(task.id);
                        } catch (err) {
                            console.error(err);
                        }

                        // fix pagination
                        if (tasks.length === 1 && page > 1) {
                            setPage(page - 1);
                        }
                        else {
                      setPage(page); // trigger reload (safe)
                    }
                  }}
                />
              ))}
            </div>

            {/* Pagination */}
            <div className="flex justify-center mt-6 space-x-2">
              <button
                disabled={page === 1}
                onClick={() => setPage(page - 1)}
                className="border px-3 py-1 rounded"
              >
                Prev
              </button>

              <span>
                Page {page} of {totalPages}
              </span>

              <button
                disabled={page === totalPages}
                onClick={() => setPage(page + 1)}
                className="border px-3 py-1 rounded"
              >
                Next
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
