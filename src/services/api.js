async function readMovies(query = '') {
  const response = await fetch('/api/movies?' + new URLSearchParams({ q: query }));
  if (!response.ok) throw new Error('Unable to load movies');
  return response.json();
}
export const getPopularMovies = () => readMovies();
export const searchMovies = query => readMovies(query);
