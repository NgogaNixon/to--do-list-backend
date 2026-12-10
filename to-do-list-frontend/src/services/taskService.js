import api from "../api/api";

export const fetchTasks = () => api.get("/tasks/all");
export const fetchOneTask = (id) => api.get("/tasks/" + id);
export const fetchTasksByStatus = (status) =>
  api.get("/tasks/by-status", { params: { status } });
export const addTask = (data) => api.post("/tasks/save", data);
export const removeTask = (id) => api.delete("/tasks/delete/" + id);

export const changeTaskStatus = (id, status) =>
  api.patch("/tasks/" + id + "/status", null, { params: { status } });

// used only for the bonus
export const fetchTasksBetween = (start, end) =>
  api.get("/tasks/between", { params: { start, end } });
export const fetchStatusCounts = () => api.get("/tasks/stats/by-status");