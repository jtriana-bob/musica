import {Link, useParams} from "react-router";
import { useEffect, useState } from "react";
import { API_URL } from "../constants/api.js";
import LiteYouTubeEmbed from "react-lite-youtube-embed";

export default function AlbumDetail() {
    const { id } = useParams(); // idAlbum

    const [album, setAlbum] = useState(null);
    const [tracks, setTracks] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchTracks = async () => {
        try {
            const response = await fetch(`${API_URL}/track.php?m=${id}`);
            const data = await response.json();
            setTracks(data.track || []);
            console.log(data);
        } catch (e) {
            console.error("Error canciones:", e);
        }
    };

    const fetchAlbumDetails = async () => {
        try {
            const response = await fetch(`${API_URL}/album.php?m=${id}`);
            const data = await response.json();
            setAlbum(data.album ? data.album[0] : null);
            console.log(data);
        } catch (e) {
            console.error("Error álbum:", e);
        } finally {
            setLoading(false);
        }
    };

    // 3️⃣ Ejecutar ambos fetch al cargar el componente
    useEffect(() => {
        fetchTracks();
        fetchAlbumDetails();
    }, [id]);

    const formatDuration = (ms) => {
        if (!ms) return "--:--";
        const minutes = Math.floor(ms / 60000);
        const seconds = Math.floor((ms % 60000) / 1000);
        return `${minutes}:${seconds.toString().padStart(2, "0")}`;
    };

    const getYouTubeId = (url) => {
        if (!url) return null;
        const match = url.match(/v=([^&]+)/);
        return match ? match[1] : null;
    };


    // ⏳ Estados
    if (loading) {
        return <p className="text-center mt-10">Cargando...</p>;
    }

    if (!album) {
        return <p className="text-center mt-10">Álbum no encontrado</p>;
    }

    return (
        <div className="max-w-xl mx-auto mt-10">
            <div className="relative flex flex-col justify-center items-center">
                <Link to="/" className="btn-secondary w-fit m-4 absolute left-0 top-0">
                    ← Volver al inicio
                </Link>
                <Link to={`/artist/${album.idArtist}`} className="btn-secondary w-fit m-4 absolute right-0 top-0">
                    ← Volver al artista
                </Link>
            </div>
            <div className="flex flex-col justify-center items-center mt-20">
                <h2 className="text-3xl font-bold mb-2">
                    {album.strAlbum}
                </h2>

                <p className="text-gray-600 mb-1">
                    {album.intYearReleased}
                </p>

                <p className="text-gray-500 mb-4">
                    {album.strStyle} · {album.strGenre}
                </p>

                {album.strAlbumThumb && (
                    <img
                        src={album.strAlbumThumb}
                        alt={album.strAlbum}
                        className="rounded-xl mb-6"
                    />
                )}

                {album.strDescriptionEN && (
                    <p className="text-sm text-gray-700 mb-6">
                        {album.strDescriptionEN}
                    </p>
                )}

                <h3 className="text-xl font-semibold mb-3">
                    Canciones
                </h3>
            </div>

                <ol>
                    {tracks.map(track => {
                        const videoId = getYouTubeId(track.strMusicVid);
                        return (
                            <div key={track.idTrack} className="mb-6">
                                <div className="flex justify-between items-center mb-2 w-full">
                                    <span>{track.intTrackNumber}. {track.strTrack}</span>
                                    <span className="text-md text-gray-500"> {formatDuration(track.intDuration)}</span>
                                </div>
                                {videoId && (
                                    <LiteYouTubeEmbed id={videoId} title={track.strTrack}/>
                                )}
                            </div>
                        );
                    })}
                </ol>
        </div>
    );
}
