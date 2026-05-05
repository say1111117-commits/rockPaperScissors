// this is ResultScore.jsx

export default function ResultScore({ result, score }){

    // mapping of result ('Win', 'Lose', 'Tie\'d') to CSS classes
    const resultClasses = {
        'Win': 'win-text',
        'Lose': 'loss-text',
        'Tie\'d': 'tie-text'
    };

    const currentClass = resultClasses[result] || '';

    return(
        <div id="resultScore">
            {result ? (
                <>
                you <span className={currentClass}>{result.toUpperCase()}!</span>
                </>) : 
                "READY?"}<br />
            <p>
                <span className="win-text">Wins: {score.Wins}</span>
                <span className="tie-text">Ties: {score.Ties}</span>
                <span className="loss-text">Losses: {score.Losses}</span>
            </p>
        </div>
    );
}