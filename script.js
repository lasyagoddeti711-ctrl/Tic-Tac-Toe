let boxes=document.querySelectorAll(".box")
let resetbtn=document.querySelector("#reset")
let msg=document.querySelector(".msg")
let msgcontainer=document.querySelector(".msg-container")
let turnO=true;
let count=0;
let newgame=document.querySelector(".newbtn")
const winPattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [3,4,6],
    [3,4,5],
    [6,7,8]
]
boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box is clicked")
        if(turnO){
            box.innerText="O";
            turnO=false;
        }
            else{
                box.innerText="X";
                turnO=true;
            }
        box.disabled=true
        count++;
       let isWinner =checkWinner();
       if(count==9&& !isWinner){
        gamedraw();
       }
    })
})
const gamedraw=()=>{
    msg.innerText=`Draw Round`
    msgcontainer.classList.remove("msg-container");
   disableboxes();
}
const resetgame=()=>{
    count=0;
    turnO=true;
    enableboxes();
   msgcontainer.classList.add("msg-container")
}
const enableboxes=()=>{
    for(box of boxes){
        box.disabled=false;
        box.innerText=""
    }
}
const disableboxes=()=>{
    for(box of boxes){
        box.disabled=true;
    }
}
const showWinner=(winner)=>{
    // msg.innerText='Hurray!!The Winner is  ${winner}' 
    msg.innerText=`Hurray!! Winner is ${winner}`;
    msgcontainer.classList.remove("msg-container")
    disableboxes();
    // resetgame();
}
let checkWinner=()=>{
for(let Pattern of winPattern){
// console.log(boxes.Pattern[0].innerText,boxes.Pattern[1].innerText,boxes.Pattern[2].innerText)
pos1val=boxes[Pattern[0]].innerText
pos2val=boxes[Pattern[1]].innerText
pos3val=boxes[Pattern[2]].innerText
if(pos1val!=""&&pos2val!=""&&pos3val!=""){
    if(pos1val==pos2val&&pos2val==pos3val){
        console.log("winner",pos1val);
        showWinner(pos1val);
    }
}
}
}
newgame.addEventListener("click",resetgame)
resetbtn.addEventListener("click",resetgame)