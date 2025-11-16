import { useState } from 'react';

function PlayerThrow({ onPlayerChoice, selectedChoice, activeGame }){
    const choices = ['rock', 'paper', 'scissors'];

    const handleChoice = (choice) => {
        if (activeGame) return;
        onPlayerChoice(choice);
    };

    return (
        <section className="player-section">
            <div className="player-choices">
                {choices.map((choice) => (
                    <figure key={choice} className={`choice ${selectedChoice === choice ? 'selected' : ''}`} onClick={() => handleChoice(choice)}>
                     <img src={`/images/${choice}.PNG`} alt="Player Throw"/>
                    </figure>
                ))}
            </div>
            <h2>YOUR THROW</h2>
        </section>
    );
}

export default PlayerThrow;