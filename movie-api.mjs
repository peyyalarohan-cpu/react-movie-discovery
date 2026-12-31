const samples = [
  { id: 1, title: 'Midnight Station', release_date: '2024-04-10' },
  { id: 2, title: 'The Last Orchard', release_date: '2023-09-08' },
  { id: 3, title: 'Paper Planets', release_date: '2025-01-17' },
];

export function movieApi(token = '', fetchMovies = fetch) {
  return async (req, res, next) => {
    const url = new URL(req.url, 'http://localhost');
    if (url.pathname !== '/api/movies') return next();
    res.setHeader('Content-Type', 'application/json');
    if (req.method !== 'GET') {
      res.writeHead(405, { Allow: 'GET' }).end();
      return;
    }
    const query = (url.searchParams.get('q') || '').trim();
    if (!token) {
      res.end(JSON.stringify(samples.filter(movie => movie.title.toLowerCase().includes(query.toLowerCase()))));
      return;
    }
    const upstream = new URL(query ? 'search/movie' : 'movie/popular', 'https://api.themoviedb.org/3/');
    if (query) upstream.searchParams.set('query', query);
    try {
      const response = await fetchMovies(upstream, {
        headers: { Authorization: 'Bearer ' + token }, signal: AbortSignal.timeout(8000)
      });
      if (!response.ok) throw new Error();
      res.end(JSON.stringify((await response.json()).results));
    } catch {
      res.writeHead(502).end(JSON.stringify({ error: 'Movie service unavailable' }));
    }
  };
}
