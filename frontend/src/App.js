import React, { useState } from 'react';
import Board from './components/Board';
import ScoreBoard from './components/ScoreBoard';

function App() {
    const [showScores, setShowScores] = useState(false);

    return (
        <div className="game-container">
            {!showScores && <Board onShowScores={() => setShowScores(true)} />}

            {showScores && <ScoreBoard onBack={() => setShowScores(false)} />}
        </div>
    );
}

export default App;
