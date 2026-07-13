/* ==========================
   MOBILE MENU
========================== */

document.addEventListener("DOMContentLoaded", () => {

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navLinks");

    if(menuBtn){
        menuBtn.addEventListener("click", () => {
            navLinks.classList.toggle("show");
        });
    }

    initializeDarkMode();
    initializeStudyStreak();
    loadDashboardStats();
});

/* ==========================
   DARK MODE
========================== */

function initializeDarkMode(){

    const savedTheme =
    localStorage.getItem("theme");

    if(savedTheme === "dark"){
        document.body.classList.add("dark-mode");
    }
}

function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");

    if(document.body.classList.contains("dark-mode")){
        localStorage.setItem("theme","dark");
    }
    else{
        localStorage.setItem("theme","light");
    }
}

/* ==========================
   SEARCH COURSES
========================== */

const courses = [
    "HTML Fundamentals",
    "CSS Design",
    "JavaScript Essentials",
    "SQL Database",
    "Networking Basics",
    "Cybersecurity",
    "Web Development",
    "Responsive Design"
];

function searchCourse(){

    const input =
    document.getElementById("searchCourse")
    .value.toLowerCase();

    const resultBox =
    document.getElementById("searchResult");

    const results =
    courses.filter(course =>
    course.toLowerCase().includes(input));

    if(results.length === 0){
        resultBox.innerHTML =
        "<p>No matching courses found.</p>";
        return;
    }

    resultBox.innerHTML =
    results.map(course =>
    `<p>📘 ${course}</p>`).join("");
}

/* ==========================
   STUDY STREAK
========================== */

function initializeStudyStreak(){

    const today =
    new Date().toDateString();

    let lastVisit =
    localStorage.getItem("lastVisit");

    let streak =
    Number(localStorage.getItem("streak")) || 0;

    if(lastVisit !== today){
        streak++;
        localStorage.setItem("streak", streak);
        localStorage.setItem("lastVisit", today);
    }

    const streakElement =
    document.getElementById("streak");

    if(streakElement){
        streakElement.textContent =
        streak;
    }
}

/* ==========================
   LESSON PROGRESS
========================== */

function completeLesson(subject){

    let progress =
    Number(localStorage.getItem(subject))
    || 0;

    progress += 10;

    if(progress > 100){
        progress = 100;
    }

    localStorage.setItem(
        subject,
        progress
    );

    alert(
        `${subject} progress is now ${progress}%`
    );
}

/* ==========================
   DASHBOARD STATS
========================== */

function loadDashboardStats(){

    const lessons =
    document.getElementById("completedLessons");

    const avg =
    document.getElementById("averageScore");

    if(lessons){
        lessons.textContent =
        localStorage.getItem(
            "completedLessons"
        ) || "0";
    }

    if(avg){
        avg.textContent =
        localStorage.getItem(
            "averageScore"
        ) || "0%";
    }
}

/* ==========================
   QUIZ ENGINE
========================== */

const quizQuestions = [

{
question:"What does HTML stand for?",
answers:[
"HyperText Markup Language",
"Hyper Tool Markup Language",
"Home Text Markup Language",
"Hyper Transfer Language"
],
correct:0
},

{
question:"Which CSS property changes text color?",
answers:[
"font",
"background",
"color",
"style"
],
correct:2
},

{
question:"Which keyword declares a variable?",
answers:[
"define",
"var",
"declare",
"new"
],
correct:1
}

];

let currentQuestion = 0;
let score = 0;

function loadQuiz(){

    const question =
    document.getElementById("question");

    const answers =
    document.getElementById("answers");

    if(!question) return;

    const q =
    quizQuestions[currentQuestion];

    question.textContent =
    q.question;

    answers.innerHTML = "";

    q.answers.forEach(
    (answer,index)=>{

        const btn =
        document.createElement("button");

        btn.textContent =
        answer;

        btn.onclick = () =>
        checkAnswer(index);

        answers.appendChild(btn);
    });
}

function checkAnswer(index){

    if(
        index ===
        quizQuestions[currentQuestion]
        .correct
    ){
        score++;
    }

    currentQuestion++;

    if(
        currentQuestion <
        quizQuestions.length
    ){
        loadQuiz();
    }
    else{
        showResult();
    }
}

function showResult(){

    const question =
    document.getElementById("question");

    const answers =
    document.getElementById("answers");

    question.innerHTML =
    `Quiz Complete!<br>
     Score: ${score}/${quizQuestions.length}`;

    answers.innerHTML = "";

    localStorage.setItem(
        "averageScore",
        `${Math.round(
            (score /
            quizQuestions.length)*100
        )}%`
    );
}

/* ==========================
   TIMER
========================== */

let time = 600;

function startTimer(){

    const timer =
    document.getElementById("timer");

    if(!timer) return;

    setInterval(()=>{

        let minutes =
        Math.floor(time/60);

        let seconds =
        time%60;

        timer.textContent =
        `${minutes}:${
            seconds < 10
            ? "0"+seconds
            : seconds
        }`;

        if(time > 0){
            time--;
        }

    },1000);
}