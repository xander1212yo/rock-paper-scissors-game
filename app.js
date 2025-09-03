let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userscorepara = document.querySelector("#user-score");
const compscorepara = document.querySelector("#comp-score");
const resetbtn = document.querySelector("#reset");

const resetscores=()=>{
    userscore=0;
    compscore=0;
    userscorepara.innerText='0';
    compscorepara.innerText='0';
    msg.innerText = "Play Your Move!";
    msg.style.backgroundColor = "#090040";
}

resetbtn.addEventListener('click' , resetscores);

const genCompChoice = () =>{
    const options = ["rock" , "paper" , "scissors"];
    const randomindex =  Math.floor(Math.random()*3);
    return options[randomindex];
}

const drawGame=()=>{
    console.log("The Game was Draw.");
    msg.innerText = "Game Draw!";
    msg.style.backgroundColor = "#090040";
}

const showwinner = (userwin) =>{
    if(userwin == true) {
        userscore++;
        userscorepara.innerText = userscore; 
        console.log("Congratulations! You have won!");
        msg.innerText = "Congratulations! You have won!";
        msg.style.backgroundColor = "green";
    }
    else{
        compscore++;
        compscorepara.innerText = compscore;
        console.log("You Lose!");
        msg.innerText = "Sorry ! You Lost.";
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userchoice)=>{
    console.log("user choice = " , userchoice );
    //Generate computer choice
    const compchoice = genCompChoice();
    console.log("comp choice =" , compchoice);
    
    if(userchoice === compchoice){
        //Draw game.
        drawGame(); 
    }
    else{
        let userwin = true;
        if(userchoice === "rock"){
            //scissors , paper
            userwin = compchoice === "paper" ? false : true; 
        }
        else if(userchoice === "paper"){
            //rock , scissors
            userwin = compchoice === "scissors" ? false : true; 
        }
        else{
            //rock , paper
            userwin = compchoice === "rock" ? false : true; 
        } 
        showwinner(userwin);
    }
}

choices.forEach((i) =>{
    console.log(i);
    i.addEventListener("click" , ()=>{
        const userchoice = i.getAttribute("id");
        console.log("choice was clicked" , userchoice );
        playGame(userchoice);
    }); 
});