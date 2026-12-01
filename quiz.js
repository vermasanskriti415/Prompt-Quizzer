
// Prompt Quizzer - A Quiz Game

// 1. Quiz Questions Array
const quizQuestions = [
    {
        question: "What is the capital of India?",
        answer: "new delhi"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is known as the Father of Computers?",
        answer: "charles babbage"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    }
];

// 2. Function to run the quiz
function runQuiz() {

    // 3. Initialize score
    let score = 0;

    // 4. Loop through all questions
    for (let i = 0; i < quizQuestions.length; i++) {

        // 5. Take user input
        let userAnswer = prompt(quizQuestions[i].question);

        // 6. Normalize user input
        userAnswer = (userAnswer || "").toLowerCase().trim();

        // 7. Check the answer
        if (userAnswer === quizQuestions[i].answer) {

            score++;

            // 8. Correct answer feedback
            alert("Correct Answer! Well done.");

        } else {

            // Wrong answer feedback
            alert(
                "Wrong Answer!\nCorrect Answer: " +
                quizQuestions[i].answer
            );
        }
    }

    // 9. Display final score
    alert(
        "Quiz Completed!\nYour Final Score: " +
        score + " out of " + quizQuestions.length
    );
}

// 10. Start the quiz
runQuiz();
