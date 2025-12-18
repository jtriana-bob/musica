import React from 'react';
import {Link, Outlet} from "react-router";

export default function Header() {
    return (
        <>
            <div className="flex  justify-center m-5 bg-gray-500">
                <Link to={"/"} className={"btn"}>Inicio</Link>
                <Link to={"/favorites"} className={"btn"}>Favoritos</Link>
            </div>
            <Outlet></Outlet>
        </>

    );
};