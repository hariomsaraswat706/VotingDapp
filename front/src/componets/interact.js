import Web3 from "web3" ;


const web3 = new Web3(window.ethereum) ;

 const contractabi =[
    {
      "inputs": [],
      "stateMutability": "nonpayable",
      "type": "constructor"
    },
    {
      "inputs": [
        {
          "internalType": "string",
          "name": "name",
          "type": "string"
        }
      ],
      "name": "addstudent",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "endtime",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "owner",
      "outputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "register",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "name": "registered",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "starttime",
      "outputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "name": "students",
      "outputs": [
        {
          "internalType": "string",
          "name": "name",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "votes",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "index",
          "type": "uint256"
        }
      ],
      "name": "vote",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "address",
          "name": "",
          "type": "address"
        }
      ],
      "name": "voted",
      "outputs": [
        {
          "internalType": "bool",
          "name": "",
          "type": "bool"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    },
    {
      "inputs": [
        {
          "internalType": "uint256",
          "name": "durration",
          "type": "uint256"
        }
      ],
      "name": "votingTime",
      "outputs": [],
      "stateMutability": "nonpayable",
      "type": "function"
    },
    {
      "inputs": [],
      "name": "winner",
      "outputs": [
        {
          "internalType": "string",
          "name": "",
          "type": "string"
        },
        {
          "internalType": "uint256",
          "name": "",
          "type": "uint256"
        }
      ],
      "stateMutability": "view",
      "type": "function"
    }
  ] ;
const contractaddress = "0x5fbdb2315678afecb367f032d93f642f64180aa3" ;

const contract = new web3.eth.Contract(contractabi , contractaddress) ;

export async function connectwallet () {
    if(window.ethereum) {
const accounts = await window.ethereum.request({method : "eth_requestAccounts"})
alert("meta mask connected ")
console.log(accounts)
    }else{
        alert ("install meta mask")
    }
}

export async function addstudent(candidatename) {
    const accounts = await web3.eth.getAccounts() ;
    const  account = accounts[0] ;
    await contract.methods.addstudent(candidatename).send({
        from : account ,
        gas:500000
    })
}

    export async function register () {
const accounts = await web3.eth.getAccounts();
const account = accounts[0] ;
await contract.methods.register().send({
    from : account ,
    gas : 500000 
})
} 

export async function votingTime (duration ) {
const accounts = await web3.eth.getAccounts() ;
const account = accounts[0]
await contract.methods.votingTime(duration * 60).send({
    from : account ,
    gas : 500000
})
}

export async function vote(index) {
    const accounts = await web3.eth.getAccounts() ;
    const account = accounts[0] ;
    await contract.methods.vote(index).send({
        from : account ,
        gas : 500000 
    })
}
  
export async function winner() {
    const result = contract.methods.winner().call() ;
console.log(result)
    return result ;
    
}



