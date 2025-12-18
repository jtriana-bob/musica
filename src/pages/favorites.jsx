import React, {useContext} from 'react';
import {FavoriteArtistContext} from "../context/favoriteArtistContext.js";
import {Link} from "react-router";

export default function Favorites() {
    const {favorites} = useContext(FavoriteArtistContext);

    if (favorites.length === 0) {return <p className="text-3xl text-center bg-gray-500">No existen favoritos</p>}

    return (
        <div className="grid grid-cols-3 gap-5">
            {favorites.map (favorite => (
                <Link key={favorite.idArtist} to={`/artist/${favorite.idArtist}`}>
                    <div className="bg-gray-100 rounded-xl p-5 flex flex-col items-center hover:shadow-lg transition ">
                        <h2>{favorite.strArtist}</h2>
                        <p>{favorite.strGenre}</p>
                        <p>{favorite.strCountry}</p>
                        <img src={favorite.strArtistThumb} alt={favorite.strArtist}></img>
                    </div>
                </Link>
            ))}
        </div>
    );
};