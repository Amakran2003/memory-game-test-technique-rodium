import React, { useState, useEffect } from 'react';
import cardsData from './data.js';
import Card from './Card';
import GameOver from './GameOver.js';

function Board({ onShowScores }) {
    // État global du jeu
    const [cards, setCards] = useState([]);
    const [firstCard, setFirstCard] = useState(null);
    const [secondCard, setSecondCard] = useState(null);
    const [isChecking, setIsChecking] = useState(false);
    const [moves, setMoves] = useState(0);
    const [matchedPairs, setMatchedPairs] = useState(0);
    const [isGameOver, setIsGameOver] = useState(false);
    const [time, setTime] = useState(0);
    const [isTimerRunning, setIsTimerRunning] = useState(false);
    const [isPaused, setIsPaused] = useState(false);

    // Préparation du plateau : duplication, ajout d'IDs uniques et mélange
    useEffect(() => {
        const duplicated = [...cardsData, ...cardsData];

        const prepared = duplicated.map((card, index) => ({
            ...card,
            instanceId: index, // identifiant unique pour React
            isFlipped: false, // face cachée au départ
            isMatched: false, // pas encore trouvée
        }));

        prepared.sort(() => Math.random() - 0.5); // mélange simple
        setCards(prepared);
    }, []);

    // Clic sur une carte : gérer la sélection
    function handleCardClick(clickedCard) {
        if (isPaused) return;
        if (!isTimerRunning) {
            setIsTimerRunning(true);
        }
        if (isGameOver) return;
        if (isChecking) return;
        if (clickedCard.isFlipped) return;

        // Retourner la carte cliquée dans une copie du tableau
        const updated = cards.map((card) =>
            card.instanceId === clickedCard.instanceId ? { ...card, isFlipped: true } : card
        );
        setMoves((prev) => prev + 1);
        setCards(updated);

        // Version mise à jour de la carte cliquée
        const flipped = updated.find((c) => c.instanceId === clickedCard.instanceId);

        // Sélection de la 1ère ou 2ème carte
        if (!firstCard) setFirstCard(flipped);
        else if (!secondCard) setSecondCard(flipped);
    }

    useEffect(() => {
        let interval;

        if (isTimerRunning && !isPaused) {
            interval = setInterval(() => {
                setTime((prev) => prev + 1);
            }, 1000);
        }

        if (isGameOver) {
            setIsTimerRunning(false);
        }

        return () => clearInterval(interval);
    }, [isTimerRunning, isGameOver, isPaused]);

    // Comparaison automatique dès que 2 cartes sont sélectionnées
    useEffect(() => {
        if (firstCard && secondCard) {
            setIsChecking(true);
            const timer = setTimeout(() => {
                let updated;

                // Si les cartes matchent : on les marque comme trouvées
                if (firstCard.id === secondCard.id) {
                    setMatchedPairs((prev) => prev + 1);
                    updated = cards.map((card) =>
                        card.instanceId === firstCard.instanceId || card.instanceId === secondCard.instanceId
                            ? { ...card, isMatched: true }
                            : card
                    );
                }

                // Sinon : on les retourne à nouveau après le délai
                else {
                    updated = cards.map((card) =>
                        card.instanceId === firstCard.instanceId || card.instanceId === secondCard.instanceId
                            ? { ...card, isFlipped: false }
                            : card
                    );
                }

                const allMatched = updated.every((card) => card.isMatched);

                setCards(updated);
                setFirstCard(null);
                setSecondCard(null);
                setIsChecking(false);
                if (allMatched) {
                    setIsGameOver(true);
                    saveScore({
                        moves,
                        time,
                        date: new Date(),
                    });
                }
            }, 600);

            return () => clearTimeout(timer);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [firstCard, secondCard, cards]);

    // Redémarrer une nouvelle partie
    function restartGame() {
        const duplicated = [...cardsData, ...cardsData];

        const prepared = duplicated.map((card, index) => ({
            ...card,
            instanceId: index,
            isFlipped: false,
            isMatched: false,
        }));

        prepared.sort(() => Math.random() - 0.5);

        // reset complet
        setCards(prepared);
        setFirstCard(null);
        setSecondCard(null);
        setMoves(0);
        setMatchedPairs(0);
        setIsChecking(false);
        setIsGameOver(false);
        setTime(0);
        setIsTimerRunning(false);
    }

    function saveScore({ moves, time }) {
        const stored = JSON.parse(localStorage.getItem('scores')) || [];

        const newScore = {
            moves,
            time,
            date: new Date().toISOString(),
        };

        const allScores = [...stored, newScore];

        // Tri PRO
        allScores.sort((a, b) => {
            if (a.moves !== b.moves) return a.moves - b.moves; // moins de coups
            if (a.time !== b.time) return a.time - b.time; // moins de temps
            return new Date(a.date) - new Date(b.date); // date ancienne → haute
        });

        localStorage.setItem('scores', JSON.stringify(allScores));
    }

    // Affichage de l'écran de fin de partie
    if (isGameOver) {
        return <GameOver moves={moves} matchedPairs={matchedPairs} time={time} onRestart={restartGame} />;
    }

    // Affichage du plateau (4x4)
    return (
        <div className="game-container">
            <div className="stats-wrapper">
                <div className="game-stats">
                    <p>Coups : {moves}</p>
                    <p>Paires : {matchedPairs}/8</p>
                    <p>Temps : {time}s</p>
                </div>
            </div>
            {isPaused && (
                <div className="pause-overlay">
                    <p>⏸ Pause</p>
                </div>
            )}
            <div className="board-wrapper">
                <div className="board">
                    {cards.map((card) => (
                        <Card key={card.instanceId} card={card} onClick={handleCardClick} />
                    ))}
                </div>
            </div>

            <button className="replay-btn" onClick={restartGame}>
                Rejouer
            </button>
            <button className="score-btn" onClick={onShowScores}>
                Voir les scores
            </button>

            {!isPaused ? (
                <button className="pause-btn" onClick={() => setIsPaused(true)}>
                    ⏸️
                </button>
            ) : (
                <button className="reprendre-btn" onClick={() => setIsPaused(false)}>
                    ▶️
                </button>
            )}
        </div>
    );
}

export default Board;
