import axios from "axios";
import type { Movie } from "../types/movie";

interface MoviesHttpResponse {
  results: Movie[];
  total_pages: number;
}

interface MoviesData {
  results: Movie[];
  totalPages: number;    
}

const myKey = import.meta.env.VITE_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3/search/movie";

export const fetchMovies = async (query: string, page: number) : Promise<MoviesData> => {
    const response = await axios.get<MoviesHttpResponse>(BASE_URL, {
      params: {
        query: query,
        page
      },
      headers: {
        Authorization: `Bearer ${myKey}`,
      },
    });
  return  { results: response.data.results, totalPages: response.data.total_pages};
}