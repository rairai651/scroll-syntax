import { fetchCourses } from "../services/api";
import useFetch from "./useFetch";

function useCourses() {
  return useFetch(fetchCourses);
}

export default useCourses;
