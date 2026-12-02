import { useContext } from "react";
import AIMentorContext from "../context/AIMentorContext";

function useAIMentor() {
  return useContext(AIMentorContext);
}

export default useAIMentor;