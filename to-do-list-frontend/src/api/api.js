import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
});

// turns an axios error into a sentence we can show on the page
export function readError(error) {
  if (error.response) {
    const body = error.response.data;
    const text = typeof body === "string" ? body : "Request failed";
    return error.response.status + ": " + text;
  }
  return "Cannot reach the server. Is Spring Boot running?";
}

export default api;