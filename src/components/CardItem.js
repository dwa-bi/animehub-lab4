import React from "react";

const CardItem = ({ card, addToWatched }) => {
    return (

        <div className="col-md-4 mb-4">
            <div className="card bg-dark text-pink shadow">
                <img src={card.image} className="card-img-top" alt={card.name} />
                <div className="card-body">
                    <h5 className="card-title">{card.name}</h5>
                    <button
                        className="btn btn-outline-pink mt-2"
                        onClick={() => addToWatched(card)}
                    >
                        Додати у переглянуті
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CardItem;
