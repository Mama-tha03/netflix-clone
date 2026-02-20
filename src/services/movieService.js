import api from "./api";

export const getMoviesBySearch = async (searchTerm) => {
  const response = await api.get("/", {
    params: {
      s: searchTerm,
      type: "movie",
    },
  });
  return response.data.Search || [];
};

export const getMovieDetails = async (id) => {
  const response = await api.get("/", {
    params: {
      i: id,
      plot: "full",
    },
  });
  return response.data;
};
