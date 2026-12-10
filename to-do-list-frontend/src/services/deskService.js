import api from "../api/api";

export const fetchDesks = () => api.get("/desks/all");
export const fetchFreeDesks = () => api.get("/desks/free");
export const addDesk = (data) => api.post("/desks/save", data);
export const editDesk = (id, data) => api.put("/desks/update/" + id, data);
export const removeDesk = (id) => api.delete("/desks/delete/" + id);