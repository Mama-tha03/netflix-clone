import { createContext, useReducer } from "react";

export const MoviesContext = createContext();

const initialState = {
  featured: null,
  categories: {},
  selectedMovie: null,
  loading: false,
  error: null,
};

function moviesReducer(state, action) {
  switch (action.type) {
    case "SET_FEATURED":
      return { ...state, featured: action.payload };

    case "SET_CATEGORIES":
      return { ...state, categories: action.payload };

    case "SET_SELECTED":
      return { ...state, selectedMovie: action.payload };

    case "SET_LOADING":
      return { ...state, loading: action.payload };

    case "SET_ERROR":
      return { ...state, error: action.payload };

    default:
      return state;
  }
}

export function MoviesProvider({ children }) {
  const [state, dispatch] = useReducer(moviesReducer, initialState);

  return (
    <MoviesContext.Provider value={{ state, dispatch }}>
      {children}
    </MoviesContext.Provider>
  );
}
