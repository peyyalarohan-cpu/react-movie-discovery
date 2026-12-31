import { useState, useEffect } from 'react';
import { MovieContext } from './context';
export const MovieProvider = ({children}) => {
    const [favorites, setFavorites] = useState(() => {
        try {
            const stored = JSON.parse(localStorage.getItem('favorites') || '[]');
            return Array.isArray(stored) ? stored.filter(movie => movie && typeof movie.title === 'string') : [];
        } catch { return []; }
    });

    useEffect(() => {
        localStorage.setItem('favorites', JSON.stringify(favorites))
    }, [favorites])

    const addToFavorites = (movie) => {
        setFavorites(prev => [...prev, movie])
    }

    const removeFromFavorites = (movieId) => {
        setFavorites(prev => prev.filter(movie => movie.id !== movieId))
    }
    
    const isFavorite = (movieId) => {
        return favorites.some(movie => movie.id === movieId)
    }

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite
    }

    return <MovieContext.Provider value={value}>
        {children}
    </MovieContext.Provider>
}
