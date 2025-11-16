function ResultDisplay({ result }){
    return (
        <section className="outcome-section">
            <h3>RESULTS: </h3>
            <p className="result-message">{result}</p>
        </section>
    );
}

export default ResultDisplay;