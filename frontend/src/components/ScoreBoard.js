import React, { useEffect, useState } from 'react';

function ScoreBoard({ onBack }) {
    const [scores, setScores] = useState([]);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem('scores')) || [];

        // Trier : meilleur score = moins de coups, puis temps le plus court
        saved.sort((a, b) => {
            if (a.moves !== b.moves) return a.moves - b.moves;
            return a.time - b.time;
        });

        setScores(saved);
    }, []);

    function formatDate(d) {
        return new Date(d).toLocaleString('fr-FR', {
            year: 'numeric',
            month: 'short',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit',
        });
    }

    function formatTime(t) {
        return `${t}s`;
    }

    return (
        <div className="scoreboard-container">
            <h2>Meilleurs Scores</h2>

            {scores.length === 0 && <p>Aucun score enregistré.</p>}

            <div className="score-list">
                {scores.map((score, index) => (
                    <div key={index} className="score-item">
                        <div className="rank">#{index + 1}</div>
                        <div className="score-content">
                            <p>
                                <strong>Coups :</strong> {score.moves}
                            </p>
                            <p>
                                <strong>Temps :</strong> {formatTime(score.time)}
                            </p>
                            <p className="date">{formatDate(score.date)}</p>
                        </div>
                    </div>
                ))}
            </div>

            <button className="scoreboard-btn" onClick={onBack}>
                Retour
            </button>
        </div>
    );
}

export default ScoreBoard;
