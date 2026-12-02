import { useContext } from "react";
import StartupContext from "../context/StartupContext";

function useStartup() {
  return useContext(StartupContext);
}

export default useStartup;