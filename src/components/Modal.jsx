import { useContext } from "react";
import { MoviesContext } from "../context/MoviesContext";

function Modal() {
  const { state, dispatch } = useContext(MoviesContext);

  return (
    <div
      className="modal-overlay"
      onClick={() => dispatch({ type: "SET_SELECTED", payload: null })}
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button
          onClick={() =>
            dispatch({ type: "SET_SELECTED", payload: null })
          }
        >
          ✖
        </button>
        <h2>{state.selectedMovie.title}</h2>
        <img src={state.selectedMovie.image} alt="" />
      </div>
    </div>
  );
}

export default Modal;
