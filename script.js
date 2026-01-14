'use strict';

// console.log(document.querySelector('.message').textContent);


// document.querySelector('.number').textContent = 13;

// document.querySelector('.score').textContent = 91231;

// console.log(document.querySelector('.guess').value);
// document.querySelector('.guess').value = 12;
// console.log(document.querySelector('.guess').value);

let secretNumber = Math.trunc(Math.random()*20)+1;

let score = 20;
let highscore = 0;
const displayMessage = function(message) {
    document.querySelector('.message').textContent = message;
}

// just display it for setup purposes. 


document.querySelector('.check').addEventListener('click', function() {
    const guess= Number(document.querySelector('.guess').value);
    console.log(guess, typeof guess);
    if (score > 1) {
        if(!guess) {
            displayMessage('No number! Please enter one number');
            score--;
            document.querySelector('.score').textContent = score;
            document.querySelector('.highscore').textContent = highscore;
        }

        else if (guess === secretNumber) {
            displayMessage('You guessed the number');
            document.querySelector('body').style.backgroundColor = '#60b347';
            document.querySelector('.number').style.width = '60rem';
            document.querySelector('.number').textContent = secretNumber;
            if (score > highscore) {
                highscore = score;
            }
            document.querySelector('.highscore').textContent = highscore;

        }

        else if (guess !== secretNumber) {
            if (score > 1) {
            displayMessage(guess > secretNumber ? 'The guess is too high' : 'The guess is too low');
            score--;
            document.querySelector('.score').textContent = score;
        }
    }   
    } 

    //     else if (guess > secretNumber) {
    //         document.querySelector('.message').textContent = 'The guess is too high' : ;
    //         score--;
    //         document.querySelector('.score').textContent = score;
    //     }
    //     else if (guess < secretNumber) {
    //         document.querySelector('.message').textContent = 'The guess is too low';
    //         score--;
    //         document.querySelector('.score').textContent = score;
    //     }
    // }
    else {
        displayMessage('You lost');
        document.querySelector('.score').textContent = 0;
    }
});

document.querySelector('.again').addEventListener('click', function() {
    score = 20;
    secretNumber = Math.trunc(Math.random() * 20) + 1;
    displayMessage('Start guessing...');
    document.querySelector('body').style.backgroundColor = '';
    document.querySelector('.number').style.width = '15rem';
    document.querySelector('.number').textContent = '?';
    document.querySelector('.guess').value = '';
    document.querySelector('.score').textContent = score;
});




