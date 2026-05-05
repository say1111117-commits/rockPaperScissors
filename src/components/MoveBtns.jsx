// this is MoveBtns.jsx
import { useCallback, useEffect } from "react"
import { MOVES_DATA } from "../myData/data"

export default function MoveBtns({ 
    setPlayerMove, 
    setComputerMove, 
    setResult, 
    setIsAutoPlay, 
    intervalID, 
    isPressed, 
    setIsPressed, 
    setMessage 
    }){

    const thePlayer = useCallback((move) => {
        
        setIsAutoPlay(false);
        clearInterval(intervalID.current);
    
        const compMove = theComputer();

        setPlayerMove(move);
        setComputerMove(compMove);

        setResult(move, compMove);
    }, [setPlayerMove, setComputerMove, setResult, setIsAutoPlay, intervalID, setMessage]);

    const theComputer = useCallback(()=>{
        const randomMove = MOVES_DATA[Math.floor(Math.random() * MOVES_DATA.length)];
        return randomMove.theMove;
    },[]);

    useEffect(()=>{
        const onKeyDown = (event) => {
            if (event.repeat) return;

            const key = event.key.toLowerCase();
            const pressedkey = MOVES_DATA.find(item => item.theKey === key);

            if (pressedkey && !isPressed){
                setIsPressed(pressedkey.theKey);
                thePlayer(pressedkey.theMove);
            }
        }

        const onKeyUp = (event) => {
            const key = event.key.toLowerCase();
            const pressedkey = MOVES_DATA.find(item => item.theKey === key);

            if (pressedkey){
                setIsPressed(null);
            }
        }

        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('keyup', onKeyUp);

        return () => {
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('keyup', onKeyUp);
        }
    }, [setIsPressed, thePlayer]);

    return(
        <div id="moveBtns">
            {MOVES_DATA.map(moVbtn => (
                <button 
                    className={isPressed === moVbtn.theKey ? 'pressed' : ''}
                    key={moVbtn.theMove}
                    // this part is for the mouse click btn behavior be the same as keypressed
                    onMouseDown={() => setIsPressed(moVbtn.theKey)} 
                    onMouseUp={() => setIsPressed(null)}
                    onMouseLeave={() => setIsPressed(null)}

                    onClick={() => thePlayer(moVbtn.theMove)} >
                    {moVbtn.theMove} <br />
                    '{moVbtn.theKey.toUpperCase()}
                </button>
            ))}
        </div>
    )
}