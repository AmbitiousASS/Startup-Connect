import { useContext } from "react";
import SavedInternshipContext from "../context/SavedInternshipContext";

export default function useSavedInternships() {
  return useContext(SavedInternshipContext);
}