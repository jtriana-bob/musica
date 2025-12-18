import { useState, useEffect } from 'react';
import { API_URL } from '../constants/api.js';

export const UseArtistDetail = (id) => {
    const [details, setDetails] = useState(null);
    const [topSongs, setTopSongs] = useState([]);
    const [albums, setAlbums] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchDetails = async () => {
        try {
            const response = await fetch(`${API_URL}/artist.php?i=${id}`);
            const data = await response.json();
            setDetails(data.artists ? data.artists[0] : null);
            console.log(data);
        } catch (e) {
            console.error("Error fetching artist details:", e);
        }
    };

    const fetchTopSongs = async () => {
        if (details?.strArtist) {
            try {
                const response = await fetch(`${API_URL}/track-top10.php?s=${details.strArtist}`);
                const data = await response.json();
                setTopSongs(data.track || []);
                console.log(data)
            } catch (e) {
                console.error("Error fetching top songs:", e);
            }
        }
    };

    const fetchAlbums = async () => {
        console.log(details.strArtist)
        if (details?.strArtist) {
            try {
                const response = await fetch(`${API_URL}/searchalbum.php?s=${details.strArtist}`);
                const data = await response.json();
                setAlbums(data.album || []);
                console.log(data)
            } catch (e) {
                console.error("Error fetching albums:", e);
            }
        }
    };

    useEffect(() => {
        setLoading(true);
        fetchDetails();
    }, [id]);

    useEffect(() => {
        if (details?.strArtist) {
            fetchTopSongs();
            fetchAlbums();
        }
    }, [details]);

    useEffect(() => {
        if (details) {
            setLoading(false); // Set loading to false when the data is available
        }
    }, [details]);

    return { details, topSongs, albums, loading };
};
