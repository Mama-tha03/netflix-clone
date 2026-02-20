import axios from "axios";

const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

const api = axios.create({
  baseURL: "https://www.omdbapi.com/",
});

api.interceptors.request.use((config) => {
  config.params = {
    ...config.params,
    apikey: API_KEY,
  };
  return config;
});

export default api;
