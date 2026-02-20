let flashcards = [
    {question: "What is JavaScript?", answer: "A programming language"},
    {question: "What is HTML?", answer: "Markup language for web pages"}
];

let currentIndex = 0;

const questionEl = document.getElementById("question");
const answerEl = document.getElementById("answer");
const showBtn = document.getElementById("showAnswer");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

function showCard() {
    questionEl.textContent = flashcards[currentIndex].question;
    answerEl.style.display = "none";
    answerEl.textContent = flashcards[currentIndex].answer;
}

showBtn.addEventListener("click", () => {
    answerEl.style.display = "block";
});

nextBtn.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % flashcards.length;
    showCard();
});

prevBtn.addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + flashcards.length) % flashcards.length;
    showCard();
});


showCard();
const addBtn = document.getElementById("addCard");

addBtn.addEventListener("click", () => {
    let newQuestion = prompt("Enter your question:");
    let newAnswer = prompt("Enter the answer:");

    if(newQuestion && newAnswer){
        flashcards.push({question: newQuestion, answer: newAnswer});
        currentIndex = flashcards.length - 1;
        showCard();
        alert("New flashcard added!");
    } else {
        alert("Question & Answer both required!");
    }
});

