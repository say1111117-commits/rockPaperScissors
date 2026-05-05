// this is data.js

import rockImg from '../assets/images/rock.png'
import paperImg from '../assets/images/paper.png'
import scissorsImg from '../assets/images/scissors.png'

export const MOVES_DATA = [
    {theMove: 'rock', theImg: rockImg, theKey: 'z'},
    {theMove: 'paper', theImg: paperImg, theKey: 'x'},
    {theMove: 'scissors', theImg: scissorsImg, theKey: 'c'},
]

export const RULES_MOVE = {
    rock: 'scissors',
    paper: 'rock',
    scissors: 'paper'
}