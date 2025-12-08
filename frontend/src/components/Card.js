import React from 'react';

function Card({ card, onClick }) {
    const handleClick = () => {
        onClick(card);
    };

    return (
        <div className={`card-wrapper ${card.isMatched ? 'matched' : ''}`}>
            <div className={`card ${card.isFlipped ? 'flipped' : ''}`} onClick={handleClick}>
                <div className="card-inner">
                    <img src="./images/back.png" alt="back" className="card-face card-back" />

                    <img src={card.image} alt={card.name} className="card-face card-front" />
                </div>
            </div>
        </div>
    );
}

export default Card;
