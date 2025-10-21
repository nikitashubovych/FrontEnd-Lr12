const words = [
  //Простий рівень
  [
    { word: "Apple", translate: "Яблуко", answer: null },
    { word: "Dog", translate: "Собака", answer: null },
    { word: "Cat", translate: "Кіт", answer: null },
    { word: "Sun", translate: "Сонце", answer: null },
    { word: "Water", translate: "Вода", answer: null },
    { word: "Book", translate: "Книга", answer: null },
    { word: "House", translate: "Будинок", answer: null },
    { word: "Car", translate: "Машина", answer: null },
    { word: "Tree", translate: "Дерево", answer: null },
    { word: "Flower", translate: "Квітка", answer: null },
  ],
  //Середній рівень
  [
    { word: "Mountain", translate: "Гора", answer: null },
    { word: "River", translate: "Річка", answer: null },
    { word: "Window", translate: "Вікно", answer: null },
    { word: "Teacher", translate: "Вчитель", answer: null },
    { word: "Garden", translate: "Сад", answer: null },
    { word: "Family", translate: "Сім'я", answer: null },
    { word: "Bridge", translate: "Міст", answer: null },
    { word: "Travel", translate: "Подорожувати", answer: null },
    { word: "Breakfast", translate: "Сніданок", answer: null },
    { word: "Evening", translate: "Вечір", answer: null },
  ],
  //Складний рівень
  [
    { word: "Knowledge", translate: "Знання", answer: null },
    { word: "Environment", translate: "Довкілля", answer: null },
    { word: "Conversation", translate: "Розмова", answer: null },
    { word: "Experience", translate: "Досвід", answer: null },
    { word: "Opportunity", translate: "Можливість", answer: null },
    { word: "Responsibility", translate: "Відповідальність", answer: null },
    { word: "Development", translate: "Розвиток", answer: null },
    { word: "Improvement", translate: "Покращення", answer: null },
    { word: "Relationship", translate: "Відносини", answer: null },
    { word: "Achievement", translate: "Досягнення", answer: null },
  ],
];

let currentDifficultyLevelIndex = 0;
let currentWordIndex = 0;
let rightAnswerCounter = 0;
let wrongAnswerCounter = 0;

const RADIO_BUTTONS_EL = $(".difficulty-level-container input");

const WORD_CONTAINER_EL = $(".word-container");
const ENGLISH_WORD_EL = $(".word-container .english-word");
const USER_ANSWER_EL = $(".word-container .user-answer");
const CORRECT_ANSWER_EL = $(".word-container .correct-answer");

const PREV_WORD_BTN_EL = $(".prev-word-btn");
const CURRENT_WORD_NUMBER_EL = $(".current-word-number");
const NEXT_WORD_BTN_EL = $(".next-word-btn");

const ANSWER_INPUT_EL = $(".input-for-answer");

const RIGHT_ANSWER_COUNTER_EL = $(".right p");
const WRONG_ANSWER_COUNTER_EL = $(".wrong p");

RADIO_BUTTONS_EL.on("click", (event) => selectDifficulty(event));
PREV_WORD_BTN_EL.on("click", () => slideWord(-1));
NEXT_WORD_BTN_EL.on("click", () => slideWord(1));
ANSWER_INPUT_EL.on("keydown", (event) => checkAnswer(event));

$(document).ready(init);

function init() {
  currentWordIndex = 0;
  RADIO_BUTTONS_EL[currentDifficultyLevelIndex].checked = true;

  shuffleTheArray(words[currentDifficultyLevelIndex]);

  ENGLISH_WORD_EL.text(
    `${words[currentDifficultyLevelIndex][currentWordIndex].word}`
  );

  CURRENT_WORD_NUMBER_EL.text(`${currentWordIndex + 1}/10`);
  RIGHT_ANSWER_COUNTER_EL.text(rightAnswerCounter);
  WRONG_ANSWER_COUNTER_EL.text(wrongAnswerCounter);

  WORD_CONTAINER_EL.css("box-shadow", "0 4px 6px rgba(0, 0, 0, 0.2)");
  USER_ANSWER_EL.text("");
  CORRECT_ANSWER_EL.text("");
}

//====================ДОПОМІЖНІ ФУНКЦІЇ====================

function selectDifficulty(event) {
  currentDifficultyLevelIndex = parseInt(event.target.value, 10);
  init();
}

function shuffleTheArray(array) {
  for (let i = 0; i < 15; i++) {
    const firstWordIndex = randomInteger(0, 9);
    const secondWordIndex = randomInteger(0, 9);

    const pivot = array[firstWordIndex];
    array[firstWordIndex] = array[secondWordIndex];
    array[secondWordIndex] = pivot;
  }
}

function randomInteger(min, max) {
  let rand = min + Math.random() * (max + 1 - min);
  return Math.floor(rand);
}

function slideWord(number) {
  currentWordIndex += number;
  if (currentWordIndex < 0) currentWordIndex = 9;
  if (currentWordIndex > 9) currentWordIndex = 0;
  renderWordCard();
}

function renderWordCard() {
  const userAnswer =
    words[currentDifficultyLevelIndex][currentWordIndex].answer;
  const rightAnswer =
    words[currentDifficultyLevelIndex][currentWordIndex].translate;

  if (userAnswer !== null) {
    CORRECT_ANSWER_EL.text(`Правильна відповідь: ${rightAnswer}`);
    USER_ANSWER_EL.text(`Ваша відповідь: ${userAnswer}`);
    if (userAnswer.toLowerCase() === rightAnswer.toLowerCase()) {
      WORD_CONTAINER_EL.css("box-shadow", "0 4px 6px rgba(0, 255, 0, 0.5)");
    } else {
      WORD_CONTAINER_EL.css("box-shadow", "0 4px 6px rgba(255, 0, 0, 0.5)");
    }
  } else {
    WORD_CONTAINER_EL.css("box-shadow", "0 4px 6px rgba(0, 0, 0, 0.2)");
    USER_ANSWER_EL.text("");
    CORRECT_ANSWER_EL.text("");
  }

  ANSWER_INPUT_EL.val("");
  CURRENT_WORD_NUMBER_EL.text(`${currentWordIndex + 1}/10`);
  ENGLISH_WORD_EL.text(
    `${words[currentDifficultyLevelIndex][currentWordIndex].word}`
  );
}

function checkAnswer(event) {
  if (words[currentDifficultyLevelIndex][currentWordIndex].answer !== null) {
    return;
  }

  const userAnswer = ANSWER_INPUT_EL.val();
  const rightAnswer =
    words[currentDifficultyLevelIndex][currentWordIndex].translate;

  if (event.key === "Enter") {
    if (userAnswer === "") {
      alert("Введіть відповідь!");
      return;
    }

    words[currentDifficultyLevelIndex][currentWordIndex].answer = userAnswer;

    if (userAnswer.toLowerCase() === rightAnswer.toLowerCase()) {
      rightAnswerCounter++;
      RIGHT_ANSWER_COUNTER_EL.text(rightAnswerCounter);
    } else {
      wrongAnswerCounter++;
      WRONG_ANSWER_COUNTER_EL.text(wrongAnswerCounter);
    }

    renderWordCard();
  }
}
