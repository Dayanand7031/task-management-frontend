import api from "./api";




export const getTasks = async (page = 1, status = "") => {
  let url = `api/tasks/?page=${page}`;
  if (status) url += `&status=${status}`;

  const res = await api.get(url);
  return res.data;
};
// Get all tasks
// export const getTasks = async () => {
//   try {
//     const res = await api.get("api/tasks/");
//     return res.data;
//   } catch (error) {
//     throw error.response?.data || "Failed to fetch tasks";
//   }
// };

// Get single task
export const getTaskById = async (id) => {
  try {
    const res = await api.get(`api/tasks/${id}/`);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to fetch task";
  }
};

// Create new task
export const createTask = async (data) => {
  try {
    const res = await api.post("api/tasks/", data);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to create task";
  }
};

// Update task
export const updateTask = async (id, data) => {
  try {
    const res = await api.put(`api/tasks/${id}/`, data);
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to update task";
  }
};

// Delete task
export const deleteTask = async (id) => {
    await api.delete(`api/tasks/${id}/`);
};



export const getTasksByStatus = async (status) => {
  try {
    const res = await api.get("api/tasks/", {
      params: { status },
    });
    return res.data;
  } catch (error) {
    throw error.response?.data || "Failed to filter tasks";
  }
};
