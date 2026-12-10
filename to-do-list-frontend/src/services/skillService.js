import api from "../api/api";

export const fetchSkills = () => api.get("/skills/all");
export const addSkill = (data) => api.post("/skills/save", data);
export const editSkill = (id, data) => api.put("/skills/update/" + id, data);
export const removeSkill = (id) => api.delete("/skills/delete/" + id);