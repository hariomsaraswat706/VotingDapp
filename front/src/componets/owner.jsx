import React, {useState} from "react";
import './owner.css' ;
import {addstudent , votingTime} from "../componets/interact" ;

function Owner({setcandidate , candidates}) {

const [voting , setvoting] = useState(0) ;


const [candidatename , setcandidatename ] = useState("")
    
async function Addstudents() {
if(!candidatename) {
    alert("Enter a name ")
}else{
    alert("name added")
}
await addstudent(candidatename)
setcandidate([
    ...candidates,
    {
        name:candidatename,
        votes : 0 
    }
])
setcandidatename("")    
    }

    async function durations() {
        await votingTime(voting)
        if(!voting ) {
            alert("set first voting time ") 
        }else{
            alert("voting time is set ") 

        }
    
    }
    return(
        <div id="card">
            <h1 id = "h1">👑Owner Panal</h1>
            <p>Only  contract owner can perform these action </p>
            <div id = "card-row">
            <div id = "inputtype">
                <h2>Add new student</h2>
                <input type="name " placeholder="Enter a student name" onChange={((e)=>setcandidatename(e.target.value))} />
                <button id = "btn3" onClick={(Addstudents)} >+ Add student</button>
            </div>
            <div id="time">
                <h2>voting contol</h2>
                <input type = "number" id="in" placholder = "Enter a  start time"  onChange={((e)=> setvoting(e.target.value))}/>
                <button class="btn1" onClick={(durations)}>Start voting</button>
            </div>

        </div>
        </div>
    )
}

export default Owner;