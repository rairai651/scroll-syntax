import { fetchNotices } from "../services/api";
import useFetch from "./useFetch";

function useNotices() {
  return useFetch(fetchNotices);
}

export default useNotices;
