import axios from "axios";
import { API_BASE_URL } from "./config";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 120000
});

export const predictAnimals = async (file, onUploadProgress) => {
  const data = new FormData();
  data.append("file", file);

  const response = await api.post("/predict", data, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress
  });

  return response.data;
};

export default api;
