import api from "../api/api";

export const fetchMembers = () => api.get("/members/all");
export const fetchOneMember = (id) => api.get("/members/" + id);
export const addMember = (data) => api.post("/members/save", data);
export const editMember = (id, data) => api.put("/members/update/" + id, data);
export const removeMember = (id) => api.delete("/members/delete/" + id);

export const giveSkill = (memberId, skillId) =>
  api.put("/members/" + memberId + "/skills/" + skillId);

export const moveToDesk = (memberId, deskNumber) =>
  api.patch("/members/" + memberId + "/desk", null, { params: { deskNumber } });