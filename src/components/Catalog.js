import React from "react";
import CardItem from "./CardItem";

const Catalog = ({ animeList, addToWatched }) => {
    return (
        <div className="row">
            {animeList.map((item) => (
                <CardItem key={item.id} card={item} addToWatched={addToWatched} />
            ))}
        </div>
    );
};

export default Catalog;
