import { fetchEvents } from "../services/api";
import useFetch from "./useFetch";

function useEvents() {
  return useFetch(fetchEvents);
}

export default useEvents;
