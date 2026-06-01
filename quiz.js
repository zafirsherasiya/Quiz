const questions = [

  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Makeup Language",
      "Hyper Text Markup Language",
      "High Text Markup Language"
    ],
    correct: 1
  },

  {
    question: "Which tag is used for paragraph?",
    options: [
      "<h1>",
      "<p>",
      "<br>"
    ],
    correct: 1
  },

  {
    question: "Which tag is used for image?",
    options: [
      "<img>",
      "<picture>",
      "<src>"
    ],
    correct: 0
  },

  {
    question: "Which tag is used for line break?",
    options: [
      "<lb>",
      "<break>",
      "<br>"
    ],
    correct: 2
  },

  {
    question: "Which tag creates hyperlink?",
    options: [
      "<a>",
      "<link>",
      "<url>"
    ],
    correct: 0
  },

  {
    question: "Which tag is used to create table?",
    options: [
      "<table>",
      "<tr>",
      "<td>"
    ],
    correct: 0
  },

  {
    question: "Which tag is used for ordered list?",
    options: [
      "<ul>",
      "<ol>",
      "<li>"
    ],
    correct: 1
  },

  {
    question: "Which attribute is used for image path?",
    options: [
      "href",
      "src",
      "alt"
    ],
    correct: 1
  },

  {
    question: "Which tag is used for biggest heading?",
    options: [
      "<h6>",
      "<head>",
      "<h1>"
    ],
    correct: 2
  },

  {
    question: "Which tag is used to create form?",
    options: [
      "<input>",
      "<form>",
      "<label>"
    ],
    correct: 1
  }

];

  let currentQuestion = 0;
  let score = 0;

  function loadQuestion(){

    let q = questions[currentQuestion];

    document.getElementById("question").innerText = q.question;

    let optionsHTML = "";

    for(let i = 0; i < q.options.length; i++){

      let optionText =
      q.options[i]
      .replace(/</g,"&lt;")
      .replace(/>/g,"&gt;");


      if(i === q.correct){

        optionsHTML += `
          <label>
            <input type="radio" name="answer" id="correct">
            ${optionText}
          </label>
        `;
      }
      else{

        optionsHTML += `
          <label>
            <input type="radio" name="answer">
            ${optionText}
          </label>
        `;
      }
    }

    document.getElementById("options").innerHTML = optionsHTML;

  }

  function checkAnswer(){

    let correctAnswer =
    document.getElementById("correct");

    if(correctAnswer.checked){

      document.getElementById("result").innerHTML =
      "✅ Correct Answer";

      score++;

    }
    else{

      document.getElementById("result").innerHTML =
      "❌ Wrong Answer";
    }

    document.getElementById("score").innerHTML =
    "Score : " + score;

    currentQuestion++;

    if(currentQuestion < questions.length){

      setTimeout(() => {

        document.getElementById("result").innerHTML = "";

        loadQuestion();

      }, 1000);

    }

    else{

      setTimeout(() => {

        document.querySelector(".quiz-box").innerHTML = `
          <h1>Quiz Finished</h1>
          <h2>Your Score : ${score} / ${questions.length}</h2>
        `;

      }, 1000);

    }

  }

  loadQuestion();