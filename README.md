This is a professional README.md structure for your Guess My Number game. It highlights the features, technical implementation, and how a user can get started.

🎲 Guess My Number!
A fun, interactive web-based logic game where players try to guess a secret number between 1 and 20. This project demonstrates core JavaScript DOM manipulation techniques, event handling, and game state management.

🎮 How to Play
Enter a number between 1 and 20 in the input box.

Click "Check!" to see if your guess is correct.

Read the feedback: * 📈 "The guess is too high"

📉 "The guess is too low"

🎉 "You guessed the number" (You win!)

Keep an eye on your score: You start with 20 points. Each wrong guess decreases your score by 1.

Beat the Highscore: Try to find the number in as few tries as possible to set a record.

Play Again: Click the "Again!" button to reset the game and generate a new secret number while keeping your current highscore.

✨ Features
Real-time Feedback: Provides instant hints based on user input.

Dynamic UI Changes: The background turns green and the number box expands when the user wins.

Score Tracking: Tracks the current score and updates the highscore if the user beats their previous record.

Game Reset: Includes functionality to reset the game state without refreshing the browser page.

Input Validation: Notifies the user if they click check without entering a number.

🛠️ Technical Implementation
The game is built using a clean separation of concerns:

HTML5: Structured the game interface including the header, main gameplay section, and scoreboards.

CSS3: Styled the interface for a modern look (external stylesheet style.css).

JavaScript (ES6+):

Used document.querySelector for DOM selection.

Utilized Math.random() and Math.trunc() to generate integers between 1 and 20.

Implemented addEventListener to handle clicks on the "Check!" and "Again!" buttons.

Refactored code using a displayMessage function to follow DRY (Don't Repeat Yourself) principles.

🚀 Installation & Setup
Clone the repository or download the source code.

Ensure you have the following files in the same folder:

index.html

style.css

script.js

Open index.html in any modern web browser.

📝 Project Note
This project was developed as a practice exercise in JavaScript DOM manipulation, focusing on event listeners, CSS styling through JS, and basic game logic flow.
