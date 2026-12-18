let start = true;
let nowTerorist;

function startGame(){
    if(start){
        let randomNumberString = (randomInt(1, 12)).toString();
        let randomButton = document.getElementById(`card${randomNumberString}`);
        nowTerorist = `card${randomNumberString}`;
        randomButton.textContent = "TERORISTA";
        start = false;
    }
    else{
        window.alert("The Game Just started!");
    }

}

function randomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function nextCard(self){
    if (self == nowTerorist){
        let randomNumberString = (randomInt(1, 12)).toString();
        let randomButton = document.getElementById(`card${randomNumberString}`);
        nowTerorist = `card${randomNumberString}`;
        document.getElementById(`${self}`).textContent = "krovi";
        randomButton.textContent = "TERORISTA";
    }
    else{
        console.log("Wrong guess...");
    }
}

function endGame(){
    if(!start){
        start = true;
        document.getElementById(nowTerorist).textContent = "krovi";
        nowTerorist = "none";
    }
    else{
        window.alert("Game Aleady Ended, Start It!")
    }
}