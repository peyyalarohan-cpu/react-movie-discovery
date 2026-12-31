# React Movie Discovery
Browse popular movies, search by title and keep favorites on this browser. With no configuration the app uses three fictional movies. For optional live data, copy .env.example to .env.local, supply a TMDB read access token and restart the local server.
Use Node 22.13+ and npm. Run `npm ci`, `npm run lint`, `npm run build` and `npm run preview`. For development use `npm run dev`. The local server handles /api/movies and holds the token. Deploying the static dist directory alone requires a separate implementation of that endpoint.

## License

Original project code is available under the [MIT License](LICENSE). Third-party components retain their respective licenses.
