import { useContext } from "react";
import SavedContext from "../context/SavedContext";

function useSaved() {
  return useContext(SavedContext);
}

export default useSaved;