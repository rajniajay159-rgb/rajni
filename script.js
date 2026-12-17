// भारत इतिहास वेबसाइट: मेन्यू, थीम, क्विज़ और संपर्क फॉर्म
document.addEventListener("DOMContentLoaded", () => {
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
    navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => navLinks.classList.remove("open")));
  }

  const themeToggle = document.getElementById("themeToggle");
  if (themeToggle) {
    if (localStorage.getItem("bharatTheme") === "dark") document.body.classList.add("dark-mode");
    themeToggle.textContent = document.body.classList.contains("dark-mode") ? "☀" : "☾";
    themeToggle.addEventListener("click", () => {
      document.body.classList.toggle("dark-mode");
      const dark = document.body.classList.contains("dark-mode");
      localStorage.setItem("bharatTheme", dark ? "dark" : "light");
      themeToggle.textContent = dark ? "☀" : "☾";
    });
  }

  const quizModal = document.getElementById("quizModal");
  const quizOpen = document.getElementById("quizOpen");
  const quizClose = document.getElementById("quizClose");
  if (quizModal && quizOpen) {
    const questions = [
      {q:"सिंधु घाटी सभ्यता के प्रमुख नगरों में कौन-सा शामिल है?", options:["पाटलिपुत्र","मोहनजोदड़ो","आगरा","दिल्ली"], answer:1, info:"मोहनजोदड़ो सिंधु घाटी सभ्यता का एक प्रमुख नगर था।"},
      {q:"मौर्य साम्राज्य की स्थापना किसने की?", options:["अशोक","समुद्रगुप्त","चंद्रगुप्त मौर्य","हर्षवर्धन"], answer:2, info:"चंद्रगुप्त मौर्य ने लगभग 322 ईसा पूर्व मौर्य साम्राज्य की स्थापना की।"},
      {q:"मुगल साम्राज्य की स्थापना भारत में किसने की?", options:["अकबर","बाबर","हुमायूँ","शाहजहाँ"], answer:1, info:"बाबर ने 1526 में पानीपत के प्रथम युद्ध के बाद मुगल सत्ता की नींव रखी।"},
      {q:"दांडी मार्च का नेतृत्व किसने किया?", options:["सुभाष चंद्र बोस","जवाहरलाल नेहरू","महात्मा गांधी","सरदार पटेल"], answer:2, info:"महात्मा गांधी ने 1930 में नमक कानून के विरोध में दांडी मार्च किया।"},
      {q:"भारत को स्वतंत्रता कब मिली?", options:["26 जनवरी 1950","15 अगस्त 1947","2 अक्टूबर 1947","9 अगस्त 1942"], answer:1, info:"भारत 15 अगस्त 1947 को स्वतंत्र हुआ।"}
    ];
    let current = 0, score = 0, answered = false;
    const questionText = document.getElementById("questionText");
    const answerOptions = document.getElementById("answerOptions");
    const feedback = document.getElementById("quizFeedback");
    const next = document.getElementById("nextQuestion");
    const progress = document.getElementById("quizProgress");

    function renderQuestion() {
      answered = false;
      const item = questions[current];
      questionText.textContent = item.q;
      answerOptions.innerHTML = "";
      feedback.textContent = "";
      next.disabled = true;
      next.textContent = current === questions.length - 1 ? "परिणाम देखें →" : "अगला प्रश्न →";
      progress.textContent = `प्रश्न ${current + 1} / ${questions.length}`;
      item.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.className = "answer-option";
        button.textContent = option;
        button.addEventListener("click", () => {
          if (answered) return;
          answered = true;
          const buttons = answerOptions.querySelectorAll("button");
          buttons.forEach((b, i) => {
            b.disabled = true;
            if (i === item.answer) b.classList.add("correct");
          });
          if (index === item.answer) {
            score++;
            feedback.textContent = "सही जवाब! " + item.info;
            feedback.style.color = "#36764d";
          } else {
            button.classList.add("wrong");
            feedback.textContent = "सही उत्तर: " + item.options[item.answer] + "। " + item.info;
            feedback.style.color = "#a34c40";
          }
          next.disabled = false;
        });
        answerOptions.appendChild(button);
      });
    }
    quizOpen.addEventListener("click", () => {
      current = 0; score = 0;
      quizModal.classList.add("show");
      quizModal.setAttribute("aria-hidden", "false");
      renderQuestion();
    });
    function closeQuiz() {
      quizModal.classList.remove("show");
      quizModal.setAttribute("aria-hidden", "true");
    }
    quizClose.addEventListener("click", closeQuiz);
    quizModal.addEventListener("click", e => { if (e.target === quizModal) closeQuiz(); });
    next.addEventListener("click", () => {
      if (current < questions.length - 1) {
        current++;
        renderQuestion();
      } else {
        questionText.textContent = "आपका परिणाम";
        answerOptions.innerHTML = `<div class="result-score">${score} / ${questions.length}</div><p>आपने ${questions.length} में से ${score} प्रश्नों के सही उत्तर दिए। ${score >= 4 ? "बहुत बढ़िया! इतिहास की आपकी जानकारी अच्छी है।" : "अच्छा प्रयास! पृष्ठों को पढ़कर फिर से कोशिश करें।"}</p>`;
        feedback.textContent = "";
        next.textContent = "दोबारा खेलें";
        next.disabled = false;
        next.onclick = () => { current = 0; score = 0; next.onclick = null; renderQuestion(); };
        progress.textContent = "क्विज़ पूरा हुआ";
      }
    });
  }

  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", event => {
      event.preventDefault();
      const name = document.getElementById("visitorName").value.trim();
      document.getElementById("formMessage").textContent = `धन्यवाद ${name}! आपका संदेश इस डेमो फॉर्म में दर्ज हो गया है।`;
      contactForm.reset();
    });
  }
});
