import axios from "axios";

const API = "http://localhost:5000/api";

export const fetchUsers = (token, search = "") =>
  axios.get(`${API}/users?search=${search}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
