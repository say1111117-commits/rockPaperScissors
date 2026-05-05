// this is ResetAuto.jsx
import { useEffect, useCallback } from "react";
import { MOVES_DATA } from "../myData/data";

export default function ResetAuto({ 
        setPlayerMove, 
        setComputerMove, 
        setResult, setScore, 
        isAutoPlay, 
        setIsAutoPlay, 
        intervalID, 
        isPressed, 
        setIsPressed 
    }){

    const handleReset = useCallback (() => {
        setPlayerMove(null);
        setComputerMove(null);
        setResult("");
        setScore({ Wins: 0, Ties: 0, Losses: 0 });
        
        clearInterval(intervalID.current);
        setIsAutoPlay(false);
    },[]);

    const handleAutoPlay = useCallback (() => {

        if(!isAutoPlay){
            setPlayerMove(null);
            setComputerMove(null);
            setResult("");
            setScore({ Wins: 0, Ties: 0, Losses: 0 });

            setIsAutoPlay(true);
            intervalID.current = setInterval(() => {

                const forPlayer = MOVES_DATA[Math.floor(Math.random() * MOVES_DATA.length)];
                const forComputer = MOVES_DATA[Math.floor(Math.random() * MOVES_DATA.length)];
                setPlayerMove(forPlayer.theMove);
                setComputerMove(forComputer.theMove);

            }, 500);
        }else{
            clearInterval(intervalID.current);
            setIsAutoPlay(false);
            setPlayerMove(null);
            setComputerMove(null);
            setResult("");
            setScore({ Wins: 0, Ties: 0, Losses: 0 });
        }
    },[isAutoPlay, intervalID]);

    useEffect(() => {
        const onKeyDown = (event) => {
            if (event.repeat) return; // stops repeated trigger ng events
            const key = event.key.toLowerCase();

            if(key === 'q'){
                setIsPressed('q');
                handleReset();
            }

            if (key === 'w'){
                setIsPressed('w');
                handleAutoPlay();
            }
        }
        const onKeyUp = () => {
            setIsPressed(null);
        }

        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('keyup', onKeyUp);

        return () => {
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('keyup', onKeyUp);
        }

    },[handleAutoPlay, handleReset]);

    return(
        <div id="resetAuto">
            <button 
                className={isPressed === 'q' ? 'pressed' : ''}

                // purpose neto is yung animation ng click and pressed is magpareho
                onMouseDown={() => setIsPressed('q')} 
                onMouseUp={() => setIsPressed(null)}
                onMouseLeave={() => setIsPressed(null)} // handles dragging cursor out

                onClick={handleReset}>
                reset <br />
                'Q
            </button>

            <button 
                className={isPressed === 'w' ? 'pressed' : ''}
                onMouseDown={() => setIsPressed('w')} 
                onMouseUp={() => setIsPressed(null)}
                onMouseLeave={() => setIsPressed(null)}

                onClick={handleAutoPlay}>
                    {isAutoPlay ? 'stop?!' : 'autoplay'}<br />
                    'W
            </button>
        </div>
    )
}