import ResetButton from './ResetButton';

function ScoreBoard({ wins, losses, ties, onReset}){
    return (
        <section className="score-section">
            <h2>SCOREBOARD</h2>
            <div className="scores">
                <p>Wins: <span className="wins">{wins}</span></p>
                <p>Losses: <span className="losses">{losses}</span></p>
                <p>Ties: <span className="ties">{ties}</span></p>
            </div>
            <ResetButton onReset={onReset} />
        </section>
    );
}

export default ScoreBoard;