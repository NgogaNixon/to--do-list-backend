import api from "../api/api";

export const fetchProjects = () => api.get("/projects/all");
export const addProject = (data) => api.post("/projects/save", data);
export const editProject = (id, data) => api.put("/projects/update/" + id, data);
export const removeProject = (id) => api.delete("/projects/delete/" + id);

export const searchByOwner = (text) =>
  api.get("/projects/by-owner-name", { params: { ownerName: text } });

export const fetchProjectsOfMember = (memberId) =>
  api.get("/projects/of-member/" + memberId);