import { useParams } from "react-router";
import { UseArtistDetail } from "../hooks/useArtistDetail.js";
import CardArtistDetail from "../components/cardArtistDetail.jsx";

export default function ArtistDetail() {
    const { id } = useParams();
    const { details, topSongs, albums, loading } = UseArtistDetail(id);

    if (loading) {
        return <p className="text-center mt-10 text-gray-500">Cargando...</p>;
    }

    if (!details) {
        return <p className="text-center mt-10 text-red-500">No se encontró el artista</p>;
    }

    return (
        <CardArtistDetail
            details={details}
            topSongs={topSongs}
            albums={albums}
        />
    );
}
