//Accessing elements from html.
let play = document.querySelector('#play');
let score = document.querySelector('.score');
let symbols = document.querySelectorAll('.symbol');
let rock = document.querySelector('#rock');
let paper = document.querySelector('#paper');
let scissor = document.querySelector('#scissor');
let finalRes = document.querySelector('#finalRes');
let userCount = document.querySelector('#userCount');
let compCount = document.querySelector('#cmpCount');
let reset = document.querySelector('#reset');

let userNum = 0;
let compNum = 0;
let userScore = 0;
let compScore = 0;

play.addEventListener("click", () =>{
    score.style.display = "flex";
    //Checking which symbol did user & comp choose.

//If user chooses rock
rock.addEventListener("click", () =>{
    userNum = 0;
    compNum = randomNum(symbols);
    console.log("Clicked on rock. & ",compNum);
    winner();
});

//If user chooses paper
paper.addEventListener("click", () =>{
    userNum = 1;
    compNum = randomNum(symbols);
    winner();
});

//If user chooses scissor
scissor.addEventListener("click", () =>{
    userNum = 2;
    compNum = randomNum(symbols);
    winner();
});
});

//Reset button
reset.addEventListener("click", () =>{
    userNum = 0;
    compNum = 0;
    userScore = 0;
    compScore = 0;
    score.style.display = "none";
    finalRes.innerHTML = "Your result of the round will appear here.";
})

/* //Checking which symbol did user & comp choose.

//If user chooses rock
rock.addEventListener("click", () =>{
    userNum = 0;
    compNum = randomNum(symbols);
    console.log("Clicked on rock. & ",compNum);
    winner();
});

//If user chooses paper
paper.addEventListener("click", () =>{
    userNum = 1;
    compNum = randomNum(symbols);
    winner();
});

//If user chooses scissor
scissor.addEventListener("click", () =>{
    userNum = 2;
    compNum = randomNum(symbols);
    winner();
}); */

// winner function
function winner(){
    if( userNum == 0 && compNum == 2 || userNum == 1 && compNum == 0 || userNum == 2 && compNum == 1)
    {
        finalRes.textContent = "Congrats! You won the round.";
        userScore++;
        userCount.textContent = `User : ${userScore}`;
    }

    else if( userNum == 0 && compNum == 1 || userNum == 1 && compNum == 2 || userNum == 2 && compNum ==0)
    {
        finalRes.textContent = "Oops! You lost the round.";
        compScore++;
        compCount.textContent =`Computer : ${compScore}`;
    }

    else{
        finalRes.textContent = "Tie!";
    }
}



//Getting random number 
 function randomNum(arr){
    const random = Math.floor(Math.random() * arr.length);
    return random;
} 
