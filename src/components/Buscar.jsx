import React, { useEffect, useState } from 'react';
import { API_URL } from "../constants/api.js";
import { Link } from "react-router";

export default function Buscar() {

    const [artist, setArtist] = useState(null);
    const [buscar, setBuscar] = useState("");
    const [loading, setLoading] = useState(false);

    const fetchArtist = async (nombre) => {
        if (!nombre) return;

        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/search.php?s=${nombre}`);
            const data = await response.json();
            setArtist(data.artists ? data.artists[0] : null);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchArtist({buscar});
    }, []);

    return (
        <div className="flex justify-center mt-10">
            <div className="card w-full max-w-3xl flex flex-col items-center gap-6">
                <div className="w-full bg-gray-100 p-6 rounded-xl flex flex-col gap-4 items-center">
                    <h2 className="text-xl text-center">Escribe el nombre del grupo o artista</h2>
                    <input type="text" placeholder="Buscar artistas..." className="input w-full max-w-md" value={buscar}
                           onChange={(e) => setBuscar(e.target.value)}/>
                    <button className="btn" onClick={() => fetchArtist(buscar)}>Buscar</button>
                </div>

                {loading && (
                    <p className="text-gray-500 animate-pulse">Cargando...</p>
                )}

                {artist && !loading && (
                    <Link to={`/artist/${artist.idArtist}`} className="w-full flex justify-center">
                        <div className="bg-gray-100 rounded-xl p-6 flex flex-col items-center gap-3 hover:shadow-lg transition">
                            <h2 className="text-2xl font-bold">{artist.strArtist}</h2>
                            <p className="text-gray-600">{artist.strGenre}</p>
                            <p className="text-gray-600">{artist.strCountry}</p>
                            <img src={artist.strArtistThumb} alt={artist.strArtist} className="w-48 rounded-lg"/>
                        </div>
                    </Link>
                )}

                {!artist && !loading && buscar && (
                    <p className="text-red-500">No se encontró el artista </p>
                )}
            </div>
        </div>
    );
}
