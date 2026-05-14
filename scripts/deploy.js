const hre=require("hardhat") ;

async function Main() {
    const contract = await hre.ethers.getContractFactory("voting")

    const Contract = await contract.deploy({
        gasLimit : 5000000
    }) ;

    await contract.deploy ;

    console.log("contract deploy at " , contract.getaddress)

}

Main().catch((error) =>{
    console.error(error) ;
    process.exitcode = 1;
})