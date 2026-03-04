import React from 'react'
import Search from './components/Search'
import { useState, useEffect } from 'react'
import Spinner from './components/Spinner';
import MovieCard from './components/MovieCard';
import { useDebounce } from 'react-use';

const API_BASE_URL = 'https://api.themoviedb.org/3'

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

const API_PARAMS = {
  language: 'ru-RU',
  include_adult: 'false'
}

const App = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [errorMessage, setErrorMessage] = useState(null)
  const [movieList, setMovieList] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')

  useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm])

  const fetchMovies = async (query = '') => {
    setIsLoading(true)
    setErrorMessage('')

    try {
      const endpoint = query 
        ? `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}&language=${API_PARAMS.language}&include_adult=${API_PARAMS.include_adult}`
        : `${API_BASE_URL}/discover/movie?sort_by=popularity.desc&language=${API_PARAMS.language}&include_adult=${API_PARAMS.include_adult}`

      const response = await fetch(endpoint, API_OPTIONS)

      if(!response.ok) {
        throw new Error(`Ошибка загрузки фильмов: ${response.status}`)
      }

      const data = await response.json()

      if(data.Response === 'False') {
        setErrorMessage(data.Error || 'Ошибка загрузки фильмов.')
        setMovieList([])
        return
      }

      setMovieList(data.results || [])
    } catch (error) {
      console.error('Ошибка при загрузке фильмов:', error)
      setErrorMessage('Ошибка загрузки фильмов. Пожалуйста, попробуйте позже.')
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm])

  return (
    <main>
      <div className='pattern'/>

      <div className='wrapper'>
        <header>
          <img src='./hero.png' alt='Hero Секция'/>
          <h1>
            Найди свое <span className='text-gradient'>кино</span> без лишних хлопот.
          </h1>

          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </header>

        <section className='all-movies'>
          <h2 className='mt-[40px]'>Все фильмы</h2>

          {isLoading ? (
            <Spinner />
          ) : errorMessage ? (
          <p className='text-red-500'>{errorMessage}</p>
          ) : (
          <ul>
            {movieList.map((movie) => (
              <MovieCard key={movie.id} movie={movie}/>
            ))}
          </ul>
          )}

          {errorMessage && <p className='text-red-500'>{errorMessage}</p>}
        </section>
      </div>
    </main>
  )
}

export default App
