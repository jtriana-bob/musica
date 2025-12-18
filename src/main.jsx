import { createRoot } from 'react-dom/client'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import './index.css'
import 'react-lite-youtube-embed/dist/LiteYouTubeEmbed.css';
import Home from "./pages/home.jsx";
import ArtistDetail from "./pages/ArtistDetail.jsx";
import AlbumDetails from "./pages/albumDetails.jsx";
import FavoriteProvider from "./providers/favoriteProvider.jsx";
import Favorites from "./pages/favorites.jsx";
import Header from "./components/header.jsx";

const router = createBrowserRouter([
    {
        path: "/",
        Component: Header,
        children: [
            {
                index: true,
                Component: Home,
            },
            {
                path: "artist/:id",
                Component: ArtistDetail,
            },
            {
                path: "album/:id",
                Component: AlbumDetails,
            },
            {
                path: "favorites",
                Component: Favorites,
            },
        ],
    },
]);

createRoot(document.getElementById("root")).render(
    <FavoriteProvider>
        <RouterProvider router={router} />
    </FavoriteProvider>
);