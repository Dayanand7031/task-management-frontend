import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { createTask, updateTask, getTaskById } from "../api/taskApi";
import TaskForm from "../components/TaskForm";
import Navbar from "../components/Navbar";

export default function AddEditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (id) {
      getTaskById(id).then(setTask);
    }
  }, [id]);

  const handleSubmit = async (data) => {
    setLoading(true);
    if (id) {
      await updateTask(id, data);
    } else {
      await createTask(data);
    }
    setLoading(false);
    navigate("/");
  };

  if (id && !task) return <p>Loading...</p>;

  return (
    <>
      <Navbar />
      <TaskForm
        initialData={task || {}}
        onSubmit={handleSubmit}
        loading={loading}
      />
    </>
  );
}
