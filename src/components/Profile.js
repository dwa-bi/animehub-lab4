import React, { useState } from "react";

const Profile = ({ watched, removeFromWatched }) => {
    const [nickname, setNickname] = useState("Діана");
    const [newName, setNewName] = useState("");

    const handleChange = () => {
        if (newName.trim() !== "") {
            setNickname(newName);
            setNewName("");
        }
    };

    return (
        <div className="profile text-center">
            <img
                src="/naruto.jpg"
                alt="avatar"
                className="rounded-circle mb-3"
                width="120"
                height="120"
            />
            <h2 className="text-pink">{nickname}</h2>
            <input
                type="text"
                className="form-control w-50 mx-auto mt-2"
                placeholder="Змінити нікнейм"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
            />
            <button className="btn btn-outline-pink mt-2" onClick={handleChange}>
                Зберегти
            </button>

            <h3 className="mt-4 text-pink">Переглянуті аніме</h3>
            <div className="row">
                {watched.length === 0 ? (
                    <p>Ще нічого не додано.</p>
                ) : (
                    watched.map((anime) => (
                        <div key={anime.id} className="col-md-6 mb-3">
                            <div className="card bg-dark text-pink shadow">
                                <div className="card-body">
                                    <h5>{anime.name}</h5>
                                    <button
                                        className="btn btn-outline-danger mt-2"
                                        onClick={() => removeFromWatched(anime.id)}
                                    >
                                        Видалити
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Profile;

