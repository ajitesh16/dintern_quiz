# Interactive Quiz Application — DInterns Task 02

A responsive, browser-based multiple-choice quiz built using **HTML, CSS and vanilla JavaScript**.

## Features

- Eight predefined multiple-choice questions
- Displays one question at a time
- Four selectable options per question
- Prevents unanswered questions from being skipped
- Shows question number and progress bar
- Calculates final score, correct answers, incorrect answers and percentage
- Displays a result message based on performance
- Restart button to retake the quiz
- Responsive design for desktop and mobile
- No backend, packages or build tools required

## Run locally in VS Code

1. Extract the ZIP file.
2. Open the `dintern_quiz` folder in VS Code.
3. Open `index.html` in your browser, or use the Live Server extension:
   - Right-click `index.html`
   - Select **Open with Live Server**

## Customise the questions

Open `script.js`. Edit the `questions` array.

Each question has:
- `category`: the question category
- `question`: the question text
- `options`: an array of four choices
- `answer`: the zero-based index of the correct option (0 = first option)

## GitHub submission

Create a public repository named:

`dintern_quiz`

Upload the extracted project files (`index.html`, `style.css`, `script.js`, `README.md`) directly through GitHub's **Add file → Upload files** option, then commit the changes to the `main` branch.

## Notes

All questions and answers are predefined in `script.js`. The application runs entirely in the browser and does not require a server or database.
