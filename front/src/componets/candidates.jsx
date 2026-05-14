import React   from "react";
import './candidates.css' ;
import {vote} from "../componets/interact"


function Candidate({candidates = []}) {


async function votes(index) {
    await vote(index) ;
    alert ("voted succesfully")
    console.log(index) ;
    
}
    return(
        <div id= "candidat">

            <h1 id ="candi">👤Candidates</h1>
            <p>Choose your favorite candidate and vote . </p>
<>
<div id="sec">
    {candidates?.map((candidat ,index) => {
return(
<div id="cards" key = {index}>
    
<h3>Name : {candidat.name}</h3>



<button onClick={(e)=> votes(index)}>Vote</button>
    
    </div>
);
})}
</div>

</>
        </div>
    )
}

export default Candidate ;