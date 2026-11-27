
var quiz = [
    {
        question1: "What is JavaScript?",
        opt1: "JavaScript is a scripting language used to make the website interactive",
        opt2: "JavaScript is an assembly language used to make the website interactive",
        opt3: "JavaScript is a compiled language used to make the website interactive",
        opt4: "None of the mentioned",
        ans: "JavaScript is a scripting language used to make the website interactive"
    },
    {
        question2: "Among the given statements, which statement defines closures in JavaScript?",
        opt1: "JavaScript is a function enclosed with references to its inner function scope",
        opt2: "JavaScript is a function enclosed with references to its lexical environment",
        opt3: "JavaScript is a function enclosed with the object to its inner function scope",
        opt4: "None of the mentioned",
        ans: "JavaScript is a function enclosed with references to its lexical environment"
    },
    {
        question3: "Arrays in JavaScript are defined by which of the following statements?",
        opt1: "It is an ordered list of values",
        opt2: "It is an ordered list of objects",
        opt3: "It is an ordered list of strings",
        opt4: "It is an ordered list of functions",
        ans: "It is an ordered list of values"
    },
    {
        question4: "Which of the following is not a JavaScript data type?",
        opt1: "Null type",
        opt2: "Undefined type",
        opt3: "Number type",
        opt4: "All of the mentioned",
        ans: "All of the mentioned"
    },
    {
        question5: "Where is client-side JavaScript code embedded within HTML documents?",
        opt1: "A URL that uses javascript:code",
        opt2: "A URL that uses javascript:protocol",
        opt3: "A URL that uses javascript:encoding",
        opt4: "A URL that uses javascript:stack",
        ans: "A URL that uses javascript:protocol"
    },
    {
        question6: "What is the full form of DOM?",
        opt1: "Document Object Model",
        opt2: "Data Object Model",
        opt3: "Digital Object Model",
        opt4: "Document Oriented Model",
        ans: "Document Object Model"
    },
    {
        question7: "Which object is the main entry point to client-side JavaScript features and APIs?",
        opt1: "Position",
        opt2: "Window",
        opt3: "Standard",
        opt4: "Location",
        ans: "Window"
    },
    {
        question8: "Which of the following can be used to call a JavaScript code snippet?",
        opt1: "Function/Method",
        opt2: "Preprocessor",
        opt3: "Triggering Event",
        opt4: "RMI",
        ans: "Function/Method"
    }
];

var quizApp = document.getElementById("quizApp");

var currentQuestion = 0;
var score = 0;

function showQuestion() {
    var q = quiz[currentQuestion];

    var questionText = q.question1 || q.question2 || q.question3 ||
                       q.question4 || q.question5 || q.question6 ||
                       q.question7 || q.question8;

    quizApp.innerHTML = "";

    var heading = document.createElement("h5");
    heading.innerHTML = "Question " + (currentQuestion + 1) +
                        " of " + quiz.length;
    quizApp.appendChild(heading);

    var question = document.createElement("p");
    question.innerHTML = questionText;
    question.className = "fw-bold mt-3";
    quizApp.appendChild(question);

    var options = [q.opt1, q.opt2, q.opt3, q.opt4];

    for (var i = 0; i < options.length; i++) {
        var label = document.createElement("label");
        label.className = "option-box";

        var radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer";
        radio.value = options[i];

        label.appendChild(radio);
        label.appendChild(document.createTextNode(" " + options[i]));

        quizApp.appendChild(label);
    }

    var nextButton = document.createElement("button");
    nextButton.innerHTML = "Next Question";
    nextButton.className = "btn btn-primary mt-3";

    nextButton.onclick = function () {
        var selected = document.querySelector(
            'input[name="answer"]:checked'
        );

        if (selected == null) {
            alert("Please select an answer!");
            return;
        }

        if (selected.value == q.ans) {
            score++;
        }

        currentQuestion++;

        if (currentQuestion < quiz.length) {
            showQuestion();
        } else {
            showResult();
        }
    };

    quizApp.appendChild(nextButton);
}

function showResult() {
    quizApp.innerHTML = "";

    var percentage = (score / quiz.length) * 100;

    quizApp.innerHTML =
        "<h3 class='text-center'>Quiz Completed!</h3>" +
        "<h4 class='text-center mt-4'>Your Score: " +
        score + " / " + quiz.length + "</h4>" +
        "<h4 class='text-center'>Percentage: " +
        percentage.toFixed(2) + "%</h4>" +
        "<p class='text-center mt-3'>Correct Answers: " +
        score + "</p>";

    var restartButton = document.createElement("button");
    restartButton.innerHTML = "Restart Quiz";
    restartButton.className = "btn btn-primary d-block mx-auto mt-3";

    restartButton.onclick = function () {
        currentQuestion = 0;
        score = 0;
        showQuestion();
    };

    quizApp.appendChild(restartButton);
}

showQuestion();
