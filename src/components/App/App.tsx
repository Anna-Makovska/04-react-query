import SearchBar from '../SearchBar/SearchBar'
import MovieGrid from '../MovieGrid/MovieGrid'
import  css from './App.module.css'
import { fetchMovies } from '../../services/movieService'
import { useState } from 'react'
import type { Movie } from '../../types/movie'
import { Toaster } from 'react-hot-toast'
import Loader from '../Loader/Loader'
import  ErrorMessage  from '../ErrorMessage/ErrorMessage'
import MovieModal from '../MovieModal/MovieModal'
import { keepPreviousData, useQuery } from '@tanstack/react-query'
import ReactPaginate from 'react-paginate'

function App() {
  const [query, setQuery] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
  const [page, setPage] = useState(1);

  const handleModalClose = () => {
    setIsModalOpen(false);
    setSelectedMovie(null);
  };

  const handleModalOpen = (movie: Movie) => {
    setSelectedMovie(movie);
    setIsModalOpen(true);
  };


  const { data, isLoading, isError, isSuccess } = useQuery({
    queryKey: ['movies', page, query],
    queryFn: () => fetchMovies(query, page),
    enabled: query.length > 0,
    placeholderData: keepPreviousData,
  });

const totalPages = data?.totalPages ?? 0;
const movies = data?.results ?? [];


  const handleSearch = (query: string) => {
    setPage(1);
    setQuery(query);
    console.log(data)
  };
 

  return (
    <>
      <Toaster position="top-center" />
      <SearchBar onSubmit={handleSearch} />
      {isSuccess && totalPages > 1 && (
          <ReactPaginate
            pageCount={totalPages}
            onPageChange={({ selected }) => setPage(selected + 1)}
            forcePage={page - 1}
            containerClassName={css.pagination}
            activeClassName={css.active}
            nextLabel="→"
            previousLabel="←"
          /> 
      )}
      {movies.length > 0 && (
        <MovieGrid movies={movies} onSelect={handleModalOpen} />
      )}
      {isLoading && <Loader />}
      {isError && <ErrorMessage />}
      {isModalOpen && selectedMovie && (
        <MovieModal onClose={handleModalClose} movie={selectedMovie} />
      )}
    </>
  );
}

export default App
