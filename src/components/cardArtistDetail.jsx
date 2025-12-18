import { Link } from "react-router";
import {useContext} from "react";
import {FavoriteArtistContext} from "../context/favoriteArtistContext.js";

export default function CardArtistDetail({ details, topSongs, albums }) {
    const {isFavorite, addFavorite, removeFavorite} = useContext(FavoriteArtistContext);
    const isCurrentArtistFavorite = isFavorite(details.idArtist);

    return (
        <div className="flex justify-center mt-10">
            <div className="card w-full max-w-5xl flex flex-col gap-8">

                <Link to="/" className="btn-secondary w-fit">
                    ← Volver al inicio
                </Link>
                <div className="flex items-center justify-center relative bg-gray-500">
                    <img src={details.strArtistLogo} className="items-center"/>
                    {isCurrentArtistFavorite ? (
                        <button onClick={() => removeFavorite(details.idArtist)} className="absolute top-2 right-2">
                            <img src="/star-yellow.svg" alt="Quitar favorito" className="w-14 h-14" />
                        </button>
                    ) : (
                        <button onClick={() => addFavorite(details)} className="absolute top-2 right-2">
                            <img src="/star-white.svg" alt="Agregar favorito" className="w-15 h-15" />
                        </button>
                    )}
                </div>

                <div className="flex flex-col items-center text-center gap-3">
                    <h2 className="text-3xl font-bold">
                        {details.strArtist}
                    </h2>
                    <div className="flex gap-4 text-gray-600">
                        <p>{details.strGenre}</p>
                        <p>{details.strCountry}</p>
                    </div>
                </div>

                <img
                    src={details.strArtistBanner}
                    alt={details.strArtist}
                    className="w-full rounded-xl"
                />

                {topSongs.length > 0 && (
                    <div>
                        <h3 className="text-2xl font-semibold mb-4">
                            Top canciones
                        </h3>
                        <ul className="list-disc pl-6">
                            {topSongs.map(song => (
                                <li key={song.idTrack} className="block  rounded-xl p-3 text-center hover:shadow-md hover:bg-gray-200 transition">
                                    <Link key={song.idAlbum} to={`/album/${song.idAlbum}`}>
                                    {song.strTrack} - {song.strAlbum}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {albums.length > 0 && (
                    <div>
                        <h3 className="text-2xl font-semibold mb-4">
                            Álbumes
                        </h3>

                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                            {albums.map(album => (
                                <Link key={album.idAlbum} to={`/album/${album.idAlbum}`} className="block bg-gray-100 rounded-xl p-3 text-center hover:shadow-md transition">
                                    {album.strAlbumThumb ? (
                                        <img
                                            src={album.strAlbumThumb}
                                            alt={album.strAlbum}
                                            className="rounded-lg"
                                        />
                                    ) : (
                                        <div className="h-40 bg-gray-300 flex items-center justify-center">
                                            Sin imagen
                                        </div>
                                    )}

                                    <h4 className="font-semibold mt-2">
                                        {album.strAlbum}
                                    </h4>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}
