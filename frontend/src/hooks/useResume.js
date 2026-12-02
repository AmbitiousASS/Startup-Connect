import { useContext } from "react";
import ResumeContext from "../context/ResumeContext";

function useResume() {
  return useContext(ResumeContext);
}

export default useResume;