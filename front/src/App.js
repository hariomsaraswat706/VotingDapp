import React ,{useState} from 'react';

import  Navbar from './componets/navbar.jsx'
import './App.css';
import Owner from './componets/owner.jsx' ; 
import Register from './componets/register.jsx'
import Candidate from './componets/candidates.jsx' ;
import Result from './componets/result.jsx' ;
function App() {
  const [candidates , setcandidate] = useState([])
  return (
    <div className="App">
    <Navbar/>
    <Owner setcandidate ={setcandidate} candidates={candidates}/>
    <Register/>
    <Candidate  candidates = {candidates}/>
    <Result candidates = {candidates}/>
    </div>
  );
}

export default App;
