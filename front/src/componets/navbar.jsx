import React from "react";
import photo from './image.jpg'
import './Navbar.css'
import {connectwallet} from "../componets/interact"
function Navbar () {

    
    
    async function Init () {
        await connectwallet() ;
        console.log(window.ethereum) 
        
    }

    return(
        <div>
            <>
            <div id="Navbar">
                
                
                <ul>
                <li id="main">Voting-Dapp</li>    
                <li >🏠Home</li>
                <li> About</li>
                <li> How to work</li>
                <li>results</li>
                <li>Help</li>
                <button id = "btn10" onClick={(Init)}>ConectWallet</button>
        </ul>

        <img id ="image" Src = {photo} alt="img" /> 
            </div>
           
            </>
        </div>
    )
}

export default Navbar ; 