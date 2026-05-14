import React ,{useState}from "react";
import {winner} from '../componets/interact' ;
import './Result.css'

function Result ({candidates}) {

const [winners , setwinner] = useState({
    name : "", 
    votes:0
})

    async function getWinner () {
const result = await winner() ;
console.log(result)
setwinner({
    name :result[0],
    votes : result[1]
}) 

    }
    return(
        <div id ="Data">
            <>
            <h1 id ="rh1">👑 Winner</h1>
            <div id = "box1">
            <h1 id = "rh2">winner :{winners.name}</h1>
            <h1 id = "rh2">votes : {Number(winners.votes)}</h1>
            <button id ="rbtn" onClick={(getWinner)}>Winner</button>
            </div>
            </>
        </div>
    )

} 

export default Result ; 