let start = true;
let nowTerorist;
let points = document.getElementById("counter-value").textContent;
let countdownValue;
let x;

function startGame(){
    if(start){
        countdownValue = 60
        document.getElementById("countdown-value").textContent = countdownValue;
        x = setInterval(function(){
            countdownValue--;
            document.getElementById("countdown-value").textContent = countdownValue;
            if(countdownValue < 1){
                endGame();
            };
        }, 1000);
        let randomNumberString = (randomInt(1, 12)).toString();
        let randomButton = document.getElementById(`card${randomNumberString}`);
        nowTerorist = `card${randomNumberString}`;
        points = 0;
        document.getElementById("counter-value").textContent = points;
        randomButton.src = "./img/terorist.png";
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
        document.getElementById(`${self}`).src = "./img/Csgo_dust2.0.jpg";
        points++;
        document.getElementById("counter-value").textContent = points;
        randomButton.src = "./img/terorist.png";
    }
    else{
        console.log("Wrong guess...");
    }
}

function endGame(){
    if(!start){
        start = true;
        document.getElementById(nowTerorist).src = "./img/Csgo_dust2.0.jpg";
        nowTerorist = "none";
        clearInterval(x);
        window.alert(`Gratuluji, zneškodnil jsi ${points} teroristů!`)
        points = 0;
        document.getElementById("counter-value").textContent = points;
        document.getElementById("countdown-value").textContent = 0;
    }
    else{
        window.alert("Game Aleady Ended, Start It!")
    }
}