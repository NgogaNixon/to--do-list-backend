import api from "../api/api";

export const addWorkLog = (taskId, data) =>
  api.post("/work-logs/save", data, { params: { taskId } });

export const fetchLogsOfProject = (projectCode) =>
  api.get("/work-logs/project/" + projectCode);

export const removeWorkLog = (id) => api.delete("/work-logs/delete/" + id);