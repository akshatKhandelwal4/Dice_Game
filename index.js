// Implementation for dice 1.
let randomNumber1 = (Math.random()*6);
randomNumber1 = Math.floor(randomNumber1)+1;  // random number [1-6]

let randomDiceImage1 = "dice" + randomNumber1 + ".png";  // image based upon the random number.
let randomDiceImageSource1 = "images/" + randomDiceImage1;  

document.querySelectorAll('img')[0].setAttribute('src', randomDiceImageSource1);



// Implementation for dice 2.
let randomNumber2 = (Math.floor(Math.random()*6)) + 1;
let randomDiceImageSource2 = "images/dice" + randomNumber2 + ".png";

document.querySelectorAll('img')[1].setAttribute("src", randomDiceImageSource2);



if(randomNumber1 > randomNumber2) {
    document.querySelector('h1').textContent = 'Player 1 wins  🚩 ';
}
else if(randomNumber1 < randomNumber2) {
    document.querySelector('h1').textContent = 'Player 2 wins  🚩 ';
}
else {
    document.querySelector('h1').textContent = 'Draw  🤝';
}

