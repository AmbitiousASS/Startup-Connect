import { useContext } from "react";
import SavedInternshipContext from "../context/SavedInternshipContext";

function useSavedInternships() {

  return useContext(
    SavedInternshipContext
  );

}

export default useSavedInternships;