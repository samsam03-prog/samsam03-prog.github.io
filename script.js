const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const lessonDetails = {
  "Introduction to Python": {
    description: "Python is a popular, beginner-friendly programming language. It is used to build websites, automate tasks, analyze data, and create many other projects.",
    code: 'print("Hello, world!")'
  },
  "Variables & Data Types": {
    description: "A variable stores information that your program can use later. Common data types include strings (text), integers (whole numbers), floats (decimal numbers), and booleans (True or False).",
    code: 'name = "Alex"\\nage = 16\\nis_student = True'
  },
  "Operators": {
    description: "Operators perform actions on values. Arithmetic operators include +, -, *, and /. Comparison operators such as == and > compare values.",
    code: 'total = 10 + 5\\nprint(total)  # 15'
  },
  "Conditional Statements": {
    description: "Conditional statements let your program make decisions. Python checks a condition and runs the matching block of code.",
    code: 'age = 18\\nif age >= 18:\\n    print("Adult")\\nelse:\\n    print("Not yet")'
  },
  "Loops": {
    description: "Loops repeat a block of code. Use a for loop when working through a sequence, or a while loop when repeating while a condition is true.",
    code: 'for number in range(3):\\n    print(number)'
  },
  "Functions": {
    description: "A function is a reusable block of code. Define it with def, give it a name, and call it whenever you need it.",
    code: 'def greet(name):\\n    print("Hello, " + name)\\n\\ngreet("Alex")'
  }
};

const modal = document.getElementById("lessonModal");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalCode = document.getElementById("modalCode");

document.querySelectorAll(".lesson-link").forEach(button => {
  button.addEventListener("click", () => {
    const topic = button.dataset.topic;
    const details = lessonDetails[topic];
    modalTitle.textContent = topic;
    modalDescription.textContent = details.description;
    modalCode.textContent = details.code;
    modal.classList.add("show");
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}
document.getElementById("modalClose").addEventListener("click", closeModal);
document.getElementById("modalDone").addEventListener("click", closeModal);
modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") closeModal();
});

const answers = document.querySelectorAll(".answer");
const feedback = document.getElementById("feedback");
answers.forEach(answer => {
  answer.addEventListener("click", () => {
    answers.forEach(item => {
      item.classList.remove("correct", "wrong");
      item.disabled = true;
    });
    if (answer.dataset.answer === "B") {
      answer.classList.add("correct");
      feedback.textContent = "Correct! The variable name is replaced with its value: Alex.";
      feedback.style.color = "#4d8738";
    } else {
      answer.classList.add("wrong");
      document.querySelector('[data-answer="B"]').classList.add("correct");
      feedback.textContent = "Not quite. The correct answer is B: Hello, Alex.";
      feedback.style.color = "#b45c4f";
    }
  });
});
document.getElementById("resetQuiz").addEventListener("click", () => {
  answers.forEach(answer => {
    answer.disabled = false;
    answer.classList.remove("correct", "wrong");
  });
  feedback.textContent = "Select an answer to see if you're correct.";
  feedback.style.color = "";
});
