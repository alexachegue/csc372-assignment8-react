import { useState, useEffect } from 'react';

function ComputerThrow({ isDeciding, onDecisionMade }) {
    const [currentImage, setCurrentImage] = useState('question-mark');
    const [finalChoice, setFinalChoice] = useState(null);
    const choices = ['rock', 'paper', 'scissors'];

    useEffect(() => {
        if(!isDeciding) {
            return;
        }
        setFinalChoice(null);

        let shuffleCount = 0;
        let totalShuffles = 6;

        const shuffleInterval = setInterval(() => {
            const randomChoice = choices[Math.floor(Math.random() * 3)];
            setCurrentImage(randomChoice);
            shuffleCount++;

            if (shuffleCount >= totalShuffles){
                clearInterval(shuffleInterval);

                // Make final choice
                const computerChoice = choices[Math.floor(Math.random() * 3)];
                setCurrentImage(computerChoice);
                setFinalChoice(computerChoice);
                onDecisionMade(computerChoice);
            }
        }, 500);

        return () => clearInterval(shuffleInterval);
    }, [isDeciding]);

    return (
        <section className="computer-section">
            <img className={`computer-choice ${finalChoice ? 'selected' : ''}`} src={`/images/${currentImage}.PNG`} alt="Computer Throw"/>
            <h2>COMPUTER THROW</h2>
        </section>
    );
}

export default ComputerThrow;