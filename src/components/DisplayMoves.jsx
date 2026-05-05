// this is DisplayMoves.jsx
import { MOVES_DATA } from "../myData/data"

export default function DisplayMoves({ playerMove, computerMove, isAutoPlay }){

    const playerImg = MOVES_DATA.find( pic => pic.theMove === playerMove);
    const computerImg = MOVES_DATA.find( pic => pic.theMove === computerMove);

    return(
        <div id="displayMoves">
            {isAutoPlay && (
                <div className="autoplay-overlay">
                    AUTOPLAYING...
                </div>
            )}
            <div className="innerMove">
                {playerMove ? (
                    <>
                    <span className="moveLabel">you choose {playerImg?.theMove}</span>
                <img src={playerImg?.theImg} />
                </>) : <span className="moveLabel">choose a move... player</span>}
            </div>
            <div className="innerMove">
                {computerMove ? (
                    <>
                    <span className="moveLabel">computer chose {playerImg?.theMove}</span>
                    <img src={computerImg?.theImg} />
                </>) : <span className="moveLabel">computer move</span> }
            </div>
        </div>
    )
}