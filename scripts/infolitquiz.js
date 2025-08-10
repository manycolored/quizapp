//declaring my global variables
// quizContainer is where all the quiz and results content will go.
const quizContainer = document.getElementById("quiz-container");
// score will be very simple. It's just a count of how many of the questions you get right; no math.
let score = 0;
// this array stores which option the user picked for each question
let userAnswers = [];


// a function that will be called later to remove the content of the quiz-container div so that the next content can be added. 
function clearing() {
    quizContainer.innerHTML="";
}


// this function first clears and then creates a div and a p within it. Within the p, it places the quiz question and option boxes.
function showElem(quizItems, index) {
    clearing();
    if (quizItems[index] != undefined) {
        // create the item and its options
        const container = document.createElement("div");
        container.classList.add("quiz-question-container");
        
        const par = document.createElement("p");
        par.innerHTML = quizItems[index].item;
        container.appendChild(par); 
    
// these option boxes are clickable and turn color depending on correct vs incorrect
        let selected = false; 
        // this makes the question options appear as boxes to click
        quizItems[index].options.forEach(option => {
            const optionBox = document.createElement("div");
            optionBox.classList.add("option-box");
                optionBox.innerText = option; 
                // answer selection below.
                // this part prevents selection of another option once an option is selected.
                // return means "exit the function" 
                // after return I've provided the value selected = true
                // otherwise it exits and returns undefined.
                // basically means "button already selected? exit function and do nothing else."
                optionBox.addEventListener("click", function() {
                    if (selected) return; 
                    selected = true;
                    container.querySelectorAll(".option-box").forEach(box => box.classList.remove("selected", "correct", "incorrect"));
                    optionBox.classList.add("selected");
                    // adding "correct"/"incorrect" as a class triggers the CSS that changes the box's color
                    userAnswers[index] = option;
                    if (option === quizItems[index].correctAnswer) {
                        optionBox.classList.add("correct");
                        // updates user's score by incrementing if correct and not doing that if incorrect.
                        score++; 
                    } else {
                        optionBox.classList.add("incorrect");
                    }
                });
                container.appendChild(optionBox);
        });
 
        // creates our next button to go to the next quiz item in the array; changes button's text at the last one
        const nextBtn = document.createElement("button");
        nextBtn.innerHTML = (index == quizItems.length - 1) ? "Finish" : "Next";
        nextBtn.addEventListener("click", function() {
            nextElem(quizItems, index, container);
        });
        container.appendChild(nextBtn);
                
        quizContainer.appendChild(container);     
    } else {
        // at the end of the quiz, displays the score
        clearing();
        const resultsBox = document.createElement("div");
        resultsBox.classList.add("results-box");
        resultsBox.innerHTML = `Your score is ${score} out of ${quizItems.length}`;
        quizContainer.appendChild(resultsBox);
        resultsBox.appendChild(redoButton);
    } 
}


// moves along the quiz items in the array. 
// at the last quiz item, it then moves along to the results.
function nextElem(quizItems, index, currentElem) {
    clearing();
    showElem(quizItems, index + 1);
}
        

// clicking the begin button starts the quiz and then hides begin button
document.getElementById("quiz-button").addEventListener("click", function() {
    score = 0; 
    userAnswers = [];
    showElem(quizItems, 0);
    this.style.display = "none";
}); 


// creates a redo button on results page, so the user can restart without refreshing the page
const redoButton = document.createElement("button");
redoButton.innerHTML = "Start Over";
redoButton.addEventListener("click", function() {
    score = 0; 
    userAnswers = [];
    showElem(quizItems, 0);
    document.getElementById("quiz-button").style.display = "none";
});


// our questions, answers, and which is the correct answer, in an array
const quizItems = [
    {
        item: "Who wrote the book of love?",
        options: ["Jesus", "Shakespeare", "Jane Austen", "Your Mom"],
        correctAnswer: "Your Mom"
    },
    {
        item: "How many wood could a woodchuck chuck if a woodchuck could chuck wood?",
        options: ["1", "pi", "six billion", "ask your Mom"],
        correctAnswer: "ask your Mom"
    },
    {
        item: "A train leaves El Paso heading east at 120kph. A pigeon is on the train. What color is my umbrella?",
        options: ["purple", "pink and black leopard spots", "black", "skyblue-pink"],
        correctAnswer: "skyblue-pink"
    },
    {
        item: "Life is like:",
        options: ["a bowl of cherries", "a box of chocolates", "a dumpster fire... filled with chocolate cherries", "three pounds of flax"],
        correctAnswer: "a bowl of cherries"
    },
];


    
  


        


