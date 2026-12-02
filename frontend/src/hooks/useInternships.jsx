import { useContext } from "react";
import InternshipContext from "../context/InternshipContext";

function useInternships() {
  const context = useContext(InternshipContext);

  if (!context) {
    throw new Error(
      "useInternships must be used inside InternshipProvider"
    );
  }

  return context;
}

export default useInternships;