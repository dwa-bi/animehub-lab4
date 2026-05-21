import React, { useState } from "react";
import Header from "./components/Header";
import Catalog from "./components/Catalog";
import Profile from "./components/Profile";
import "bootstrap/dist/css/bootstrap.min.css";
import "./index.css";

const App = () => {
    const [page, setPage] = useState("catalog");
    const [watched, setWatched] = useState([]);

    const animeList = [
        { id: 1, name: "Naruto", image: "/naruto.jpg" },
        { id: 2, name: "Bleach", image: "/bleach.jpg" },
        { id: 3, name: "One Piece", image: "/onepiece.jpg" },
    ];

    const addToWatched = (anime) => {
        if (!watched.find((item) => item.id === anime.id)) {
            setWatched([...watched, anime]);
            alert(`${anime.name} додано у переглянуті ✅`);
        }
    };

    const removeFromWatched = (id) => {
        setWatched(watched.filter((item) => item.id !== id));
    };

    return (
        <div>
            <Header setPage={setPage} page={page} />
            <div className="container mt-4">
                {page === "catalog" && <Catalog animeList={animeList} addToWatched={addToWatched} />}
                {page === "profile" && <Profile watched={watched} removeFromWatched={removeFromWatched} />}
            </div>
        </div>
    );
};

export default App;

