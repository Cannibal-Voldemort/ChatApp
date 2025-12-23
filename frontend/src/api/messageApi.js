import axios from "axios";
const API = "http://localhost:5000/api";

export const fetchMessages = (token, userId) =>
  axios.get(`${API}/messages/${userId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
