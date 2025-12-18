import { useState } from "react";
import { FavoriteArtistContext } from "../context/favoriteArtistContext.js";

export default function FavoriteProvider({ children }) {
    const [favorites, setFavorites] = useState([]);
    console.log(favorites);

    const addFavorite = (artist) => {
        setFavorites([...favorites, artist]);
    };

    const removeFavorite = (idArtist) => {
        const favoritesFiltered = favorites.filter(artist => artist.idArtist !== idArtist);
        setFavorites(favoritesFiltered);
    };

    const isFavorite = (idArtist) => {
        return favorites.some(
            artist => artist.idArtist === idArtist
        );
    };

    return (
        <FavoriteArtistContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
            {children}
        </FavoriteArtistContext.Provider>
    );
}
