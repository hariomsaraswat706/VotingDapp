// SPDX-License-Identifier: MIT

pragma solidity ^0.8.0;

contract voting {
    address public owner ;
    uint  public starttime ;
    uint  public endtime ;

 struct student{
    string name ;
    uint votes ;
 }

 student [] public students ;


 
 mapping (address => bool) public registered ;
 mapping (address => bool) public voted ;

 constructor () {
    owner = msg.sender ;
 }

 function addstudent(string memory name ) public {
require(msg.sender == owner , " only owner "); 
require(block.timestamp > starttime , " voting is not started");
students.push(student(name , 0)) ;
 }

 function register() public {
    require(!registered[msg.sender] , "you are already adde");
    require(block.timestamp > starttime , "vote is not start ");
    registered[msg.sender] = true ;
 }

 function votingTime  (uint durration) public {
    require(msg.sender == owner , "only owner ");
starttime = block.timestamp ;
endtime = block.timestamp + durration ;


 }


 function vote (uint index) public {
    require(registered [msg.sender] , "vote only registered name ");
    require(!voted[msg.sender] , "you are allredy voted");
    require(block.timestamp > starttime , " voting started ");
    require( block.timestamp < endtime , " time is not endded");

    voted[msg.sender] = true ;
    students[index].votes++ ;
 }

function winner() public view returns (string memory , uint) {

require(students.length > 0 , "no students find");

uint maxvotes = 0 ;
uint winnerindex = 0 ;

for(uint  i = 0 ; i < students.length; i++) {
if(students[i].votes > maxvotes) {
   maxvotes = students[i].votes ;
winnerindex = i ;
}
}

return (
   students[winnerindex].name ,
   students[winnerindex].votes 
) ; 


 }
}