import React , {useState} from 'react';
import './register.css' ;
import {register} from "../componets/interact"

function Register() {

    const [ registers , setregister] = useState("");

    async function registered() {
    const reg = await register() ;
    setregister(reg)
    }

    return(
<div id = "register">
    <>
    <h1 id="use"> 🧑🏻‍💻 User Registraion</h1>
    <p>You must register before you can vote. </p>
    <div id = "car-row">
    <button id ="btn2"  onClick={(registered)}>🧑🏻 Register Now</button>
    <div id="check">
        <h2 id="status"> Registration Status </h2>
        <h3> you are : {registers.name}</h3>
    </div>
    </div>
    </>
</div>
    )
}

export default Register ;