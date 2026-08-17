const screens = {
  start: document.getElementById("screen-start"),
  map: document.getElementById("screen-map"),
  loading: document.getElementById("screen-loading"),
  quiz: document.getElementById("screen-quiz"),
  results: document.getElementById("screen-results"),
};

const disciplineNames = {
  "matematica": "Matemática",
  "linguagens": "Linguagens",
  "ciencias-humanas": "Ciências Humanas",
  "ciencias-natureza": "Ciências da Natureza",
};

const API_BASE = "https://api.enem.dev/v1";
const YEARS = [2019, 2020, 2021, 2022, 2023];
const BANK_KEY = "ma7_enem_text_bank_v2";
const MAX_LOCAL_BANK = 100;

// Banco próprio de contingência para o primeiro uso totalmente offline.
// Não representa questões oficiais do ENEM.
const offlineDemoQuestions = [
  {
    title:"Questão offline 1", index:1, discipline:"matematica", year:"Offline",
    context:"Uma turma tem 40 estudantes. Em determinado dia, 25% faltaram.",
    files:[], correctAlternative:"D",
    alternativesIntroduction:"Quantos estudantes compareceram?",
    alternatives:[
      {letter:"A",text:"10"},{letter:"B",text:"20"},{letter:"C",text:"25"},
      {letter:"D",text:"30"},{letter:"E",text:"35"}
    ]
  },
  {
    title:"Questão offline 2", index:2, discipline:"linguagens", year:"Offline",
    context:"Uma campanha usa a frase: “Seu futuro começa com uma escolha”.",
    files:[], correctAlternative:"B",
    alternativesIntroduction:"A função da linguagem predominante é:",
    alternatives:[
      {letter:"A",text:"Metalinguística"},{letter:"B",text:"Conativa ou apelativa"},
      {letter:"C",text:"Fática"},{letter:"D",text:"Poética"},{letter:"E",text:"Referencial"}
    ]
  },
  {
    title:"Questão offline 3", index:3, discipline:"ciencias-natureza", year:"Offline",
    context:"Durante a fotossíntese, plantas utilizam energia luminosa para produzir matéria orgânica.",
    files:[], correctAlternative:"C",
    alternativesIntroduction:"Um dos gases consumidos nesse processo é:",
    alternatives:[
      {letter:"A",text:"Oxigênio"},{letter:"B",text:"Nitrogênio"},
      {letter:"C",text:"Dióxido de carbono"},{letter:"D",text:"Hidrogênio"},{letter:"E",text:"Hélio"}
    ]
  },
  {
    title:"Questão offline 4", index:4, discipline:"ciencias-humanas", year:"Offline",
    context:"A cidadania envolve participação na vida coletiva e o exercício de direitos e deveres.",
    files:[], correctAlternative:"A",
    alternativesIntroduction:"Uma prática ligada ao exercício da cidadania é:",
    alternatives:[
      {letter:"A",text:"Participar de decisões e debates públicos"},
      {letter:"B",text:"Ignorar regras coletivas"},
      {letter:"C",text:"Evitar qualquer participação social"},
      {letter:"D",text:"Recusar todos os deveres civis"},
      {letter:"E",text:"Impedir opiniões divergentes"}
    ]
  },
  {
    title:"Questão offline 5", index:5, discipline:"matematica", year:"Offline",
    context:"Um produto custa R$ 80 e recebe desconto de 10%.",
    files:[], correctAlternative:"B",
    alternativesIntroduction:"Qual é o preço final?",
    alternatives:[
      {letter:"A",text:"R$ 70"},{letter:"B",text:"R$ 72"},{letter:"C",text:"R$ 74"},
      {letter:"D",text:"R$ 76"},{letter:"E",text:"R$ 78"}
    ]
  },
  {
    title:"Questão offline 6", index:6, discipline:"matematica", year:"Offline",
    context:"Uma pessoa percorre 12 km em 3 horas, mantendo velocidade média constante.",
    files:[], correctAlternative:"C",
    alternativesIntroduction:"A velocidade média é:",
    alternatives:[
      {letter:"A",text:"2 km/h"},{letter:"B",text:"3 km/h"},{letter:"C",text:"4 km/h"},
      {letter:"D",text:"6 km/h"},{letter:"E",text:"9 km/h"}
    ]
  },
  {
    title:"Questão offline 7", index:7, discipline:"ciencias-natureza", year:"Offline",
    context:"O aumento da temperatura costuma acelerar diversas reações químicas.",
    files:[], correctAlternative:"A",
    alternativesIntroduction:"Isso ocorre, em geral, porque aumenta:",
    alternatives:[
      {letter:"A",text:"A frequência de colisões eficazes entre partículas"},
      {letter:"B",text:"A massa dos reagentes"},{letter:"C",text:"O volume dos átomos"},
      {letter:"D",text:"A quantidade de prótons"},{letter:"E",text:"A pressão atmosférica obrigatoriamente"}
    ]
  },
  {
    title:"Questão offline 8", index:8, discipline:"ciencias-humanas", year:"Offline",
    context:"A urbanização brasileira ocorreu de forma intensa ao longo do século XX.",
    files:[], correctAlternative:"D",
    alternativesIntroduction:"Uma consequência associada a esse processo foi:",
    alternatives:[
      {letter:"A",text:"O desaparecimento completo das cidades pequenas"},
      {letter:"B",text:"O fim da atividade industrial"},
      {letter:"C",text:"A eliminação de desigualdades espaciais"},
      {letter:"D",text:"O crescimento de regiões metropolitanas"},
      {letter:"E",text:"A redução total da mobilidade populacional"}
    ]
  },
  {
    title:"Questão offline 9", index:9, discipline:"linguagens", year:"Offline",
    context:"Em um anúncio, imagem e texto são combinados para convencer o público.",
    files:[], correctAlternative:"E",
    alternativesIntroduction:"Nesse contexto, os recursos visuais e verbais:",
    alternatives:[
      {letter:"A",text:"Funcionam sempre de forma independente"},
      {letter:"B",text:"Impedem interpretações do leitor"},
      {letter:"C",text:"Eliminam o propósito comunicativo"},
      {letter:"D",text:"Servem apenas como decoração"},
      {letter:"E",text:"Podem construir sentidos de forma integrada"}
    ]
  },
  {
    title:"Questão offline 10", index:10, discipline:"matematica", year:"Offline",
    context:"Um reservatório de 500 litros está com 60% de sua capacidade ocupada.",
    files:[], correctAlternative:"C",
    alternativesIntroduction:"Quantos litros há no reservatório?",
    alternatives:[
      {letter:"A",text:"200 L"},{letter:"B",text:"250 L"},{letter:"C",text:"300 L"},
      {letter:"D",text:"350 L"},{letter:"E",text:"400 L"}
    ]
  },
  {
    title:"Questão offline 11", index:11, discipline:"ciencias-natureza", year:"Offline",
    context:"Vacinas estimulam o organismo a desenvolver uma resposta imunológica específica.",
    files:[], correctAlternative:"B",
    alternativesIntroduction:"A principal finalidade dessa resposta é:",
    alternatives:[
      {letter:"A",text:"Eliminar todos os microrganismos do ambiente"},
      {letter:"B",text:"Preparar o sistema imune para contatos futuros com o agente"},
      {letter:"C",text:"Substituir permanentemente as células de defesa"},
      {letter:"D",text:"Impedir a produção de anticorpos"},
      {letter:"E",text:"Reduzir a temperatura corporal de forma permanente"}
    ]
  },
  {
    title:"Questão offline 12", index:12, discipline:"ciencias-humanas", year:"Offline",
    context:"A circulação de informações pelas redes digitais alterou a maneira como grupos sociais participam de debates públicos.",
    files:[], correctAlternative:"A",
    alternativesIntroduction:"Uma característica desse cenário é:",
    alternatives:[
      {letter:"A",text:"Maior velocidade de circulação de informações"},
      {letter:"B",text:"Ausência completa de conflitos de opinião"},
      {letter:"C",text:"Fim da comunicação entre grupos distintos"},
      {letter:"D",text:"Impossibilidade de produzir conteúdo pelo usuário"},
      {letter:"E",text:"Eliminação automática de informações falsas"}
    ]
  }
];

let quiz = null;
let current = 0;
let selected = null;
let answers = [];

function show(name) {
  Object.values(screens).forEach(s => s.classList.remove("active"));
  screens[name].classList.add("active");
  window.scrollTo({ top: 0, behavior: "instant" });
}

document.getElementById("start-btn").onclick = () => show("map");
document.querySelectorAll("[data-go]").forEach(btn => {
  btn.onclick = () => show(btn.dataset.go);
});
document.getElementById("back-home").onclick = resetToHome;
document.getElementById("phase-1").onclick = startQuiz;

async function startQuiz() {
  show("loading");

  try {
    quiz = await buildQuiz();
    current = 0;
    answers = [];
    selected = null;
    renderQuestion();
    show("quiz");
  } catch (error) {
    console.error(error);
    quiz = {
      source: "Banco offline MA7",
      mode: "demo",
      questions: sample(shuffle([...offlineDemoQuestions]), 5)
    };
    current = 0;
    answers = [];
    renderQuestion();
    show("quiz");
  }
}

async function buildQuiz() {
  // 1) Tenta renovar o banco com questões reais quando há internet.
  if (navigator.onLine) {
    try {
      const remote = await fetchRemoteQuestionBank();
      if (remote.questions.length >= 5) {
        saveLocalBank(remote.questions);
        return {
          source: remote.source,
          mode: "online",
          questions: sample(shuffle([...remote.questions]), 5)
        };
      }
    } catch (error) {
      console.warn("MA7: API online indisponível; usando cache local.", error);
    }
  }

  // 2) Usa questões reais previamente armazenadas no aparelho.
  const cached = loadLocalBank();
  if (cached.length >= 5) {
    const years = [...new Set(cached.map(q => q.year).filter(Boolean))];
    return {
      source: years.length === 1 ? `ENEM ${years[0]} • offline` : "ENEM • banco offline",
      mode: "cache",
      questions: sample(shuffle([...cached]), 5)
    };
  }

  // 3) Primeiro uso sem conexão: banco demonstrativo local.
  return {
    source: "Banco offline MA7",
    mode: "demo",
    questions: sample(shuffle([...offlineDemoQuestions]), 5)
  };
}

async function fetchRemoteQuestionBank() {
  const years = shuffle([...YEARS]);

  for (const year of years) {
    try {
      const response = await fetch(
        `${API_BASE}/exams/${year}/questions?limit=180&offset=0`,
        { method: "GET", mode: "cors", cache: "no-store" }
      );

      if (!response.ok) throw new Error(`HTTP ${response.status}`);

      const payload = await response.json();
      const questions = (payload.questions || [])
        .filter(validOfficialQuestion)
        .map(normalizeOfficialQuestion);

      if (questions.length >= 5) {
        return {
          source: `ENEM ${year}`,
          questions: sample(shuffle(questions), Math.min(50, questions.length))
        };
      }
    } catch (error) {
      console.warn(`MA7: falha em ENEM ${year}`, error);
    }

    await delay(1100);
  }

  throw new Error("Nenhum banco remoto disponível.");
}

function validOfficialQuestion(q) {
  const alternatives = q.alternatives || [];
  const correct = String(q.correctAlternative || "").toUpperCase();

  // Para garantir que continue utilizável offline depois, o cache local
  // prioriza perguntas que não dependem de imagens externas.
  const hasExternalImage =
    (q.files || []).length > 0 ||
    alternatives.some(a => Boolean(a.file));

  const letters = new Set(alternatives.map(a => String(a.letter || "").toUpperCase()));

  return (
    !hasExternalImage &&
    ["A","B","C","D","E"].includes(correct) &&
    letters.has(correct) &&
    alternatives.length >= 4 &&
    Boolean(q.context || q.alternativesIntroduction)
  );
}

function normalizeOfficialQuestion(q) {
  return {
    title: q.title || `Questão ${q.index || ""}`,
    index: q.index,
    discipline: q.discipline || "geral",
    year: q.year || "",
    context: q.context || "",
    files: [],
    correctAlternative: String(q.correctAlternative || "").toUpperCase(),
    alternativesIntroduction: q.alternativesIntroduction || "",
    alternatives: (q.alternatives || []).map(a => ({
      letter: String(a.letter || "").toUpperCase(),
      text: a.text || "",
      file: null
    }))
  };
}

function saveLocalBank(newQuestions) {
  try {
    const old = loadLocalBank();
    const map = new Map();

    [...newQuestions, ...old].forEach(q => {
      const key = `${q.year}-${q.index}-${q.discipline}`;
      if (!map.has(key)) map.set(key, q);
    });

    const merged = [...map.values()].slice(0, MAX_LOCAL_BANK);
    localStorage.setItem(BANK_KEY, JSON.stringify(merged));
  } catch (error) {
    console.warn("MA7: não foi possível salvar banco local.", error);
  }
}

function loadLocalBank() {
  try {
    const parsed = JSON.parse(localStorage.getItem(BANK_KEY) || "[]");
    return Array.isArray(parsed) ? parsed.filter(q => q && q.alternatives) : [];
  } catch {
    return [];
  }
}

function renderQuestion() {
  const q = quiz.questions[current];
  selected = null;

  document.getElementById("answer-error").classList.add("hidden");
  document.getElementById("question-count").textContent = `${current + 1}/5`;
  document.getElementById("quiz-progress").style.width = `${((current + 1) / 5) * 100}%`;
  document.getElementById("question-number").textContent = `QUESTÃO ${current + 1}`;
  document.getElementById("subject").textContent =
    disciplineNames[q.discipline] || titleCase(q.discipline || "Geral");
  document.getElementById("year").textContent = quiz.source;

  const context = document.getElementById("question-context");
  context.textContent = q.context || "";
  context.style.display = q.context ? "block" : "none";

  const intro = document.getElementById("question-intro");
  intro.textContent = q.alternativesIntroduction || "";
  intro.style.display = q.alternativesIntroduction ? "block" : "none";

  const images = document.getElementById("question-images");
  images.innerHTML = "";

  const answersBox = document.getElementById("answers");
  answersBox.innerHTML = "";

  q.alternatives.forEach(alt => {
    const option = document.createElement("div");
    option.className = "answer";
    option.dataset.letter = alt.letter;

    const letter = document.createElement("span");
    letter.className = "letter";
    letter.textContent = alt.letter;

    const content = document.createElement("div");
    content.className = "answer-text";
    const text = document.createElement("span");
    text.textContent = alt.text || "";
    content.appendChild(text);

    option.append(letter, content);
    option.onclick = () => selectAnswer(option, alt.letter);
    answersBox.appendChild(option);
  });

  const next = document.getElementById("next-btn");
  next.innerHTML =
    current === 4
      ? `FINALIZAR <span>→</span>`
      : `PRÓXIMA QUESTÃO <span>→</span>`;

  const note = document.getElementById("api-note");
  if (quiz.mode === "online") {
    note.textContent = `Questões sorteadas de ${quiz.source} via ENEM.dev. Banco salvo para uso offline.`;
  } else if (quiz.mode === "cache") {
    note.textContent = "Modo offline: usando questões do ENEM previamente salvas neste aparelho.";
  } else {
    note.textContent = "Modo offline inicial: banco demonstrativo MA7.";
  }
}

function selectAnswer(element, letter) {
  document.querySelectorAll(".answer").forEach(el => el.classList.remove("selected"));
  element.classList.add("selected");
  selected = letter;
  document.getElementById("answer-error").classList.add("hidden");
}

document.getElementById("next-btn").onclick = () => {
  if (!selected) {
    document.getElementById("answer-error").classList.remove("hidden");
    return;
  }

  answers[current] = selected;

  if (current === 4) {
    renderResults();
    show("results");
    return;
  }

  current += 1;
  renderQuestion();
  window.scrollTo({ top: 0, behavior: "smooth" });
};

function renderResults() {
  let correct = 0;
  const perArea = {};
  const review = [];

  quiz.questions.forEach((q, index) => {
    const hit = answers[index] === q.correctAlternative;
    if (hit) correct += 1;

    const area =
      disciplineNames[q.discipline] || titleCase(q.discipline || "Geral");

    if (!perArea[area]) perArea[area] = { correct: 0, total: 0 };
    perArea[area].total += 1;
    if (hit) perArea[area].correct += 1;

    review.push({ number: index + 1, hit, area });
  });

  const percent = Math.round((correct / 5) * 100);
  const xp = correct * 40 + 20;

  document.getElementById("score-percent").textContent = `${percent}%`;
  document.getElementById("score-count").textContent = `${correct} de 5`;
  document.getElementById("xp-earned").textContent = `+${xp} XP conquistados`;
  document.getElementById("result-source").textContent = quiz.source;

  const ring = document.getElementById("score-ring");
  ring.style.background =
    `conic-gradient(var(--red) ${percent}%, #f1dddd ${percent}% 100%)`;

  const chart = document.getElementById("chart");
  chart.innerHTML = "";

  Object.entries(perArea)
    .sort(([a], [b]) => a.localeCompare(b))
    .forEach(([area, data]) => {
      const score = Math.round((data.correct / data.total) * 100);
      const row = document.createElement("div");
      row.className = "chart-row";
      row.innerHTML = `
        <div class="chart-label">
          <span>${escapeHtml(area)}</span>
          <b>${data.correct}/${data.total}</b>
        </div>
        <div class="chart-track">
          <div class="chart-bar" style="width:${score}%"></div>
        </div>
        <span class="chart-value">${score}%</span>
      `;
      chart.appendChild(row);
    });

  const reviewBox = document.getElementById("review");
  reviewBox.innerHTML = "";

  review.forEach(item => {
    const box = document.createElement("div");
    box.className = `review-item ${item.hit ? "correct" : "wrong"}`;
    box.innerHTML = `
      <span>Q${item.number}</span>
      <b>${item.hit ? "✓" : "×"}</b>
      <small>${escapeHtml(shortArea(item.area))}</small>
    `;
    reviewBox.appendChild(box);
  });
}

function resetToHome() {
  quiz = null;
  current = 0;
  selected = null;
  answers = [];
  show("start");
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

function sample(array, amount) {
  return array.slice(0, amount);
}

function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

function titleCase(text) {
  return String(text)
    .replaceAll("-", " ")
    .replace(/\b\w/g, c => c.toUpperCase());
}

function shortArea(area) {
  if (area.includes("Matemática")) return "Mat.";
  if (area.includes("Linguagens")) return "Ling.";
  if (area.includes("Humanas")) return "Hum.";
  if (area.includes("Natureza")) return "Nat.";
  return area.slice(0, 5);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

// Ativa o modo PWA/offline. Em localhost ou hospedagem HTTPS,
// o service worker guarda a interface no aparelho.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .catch(error => console.warn("MA7: service worker não registrado.", error));
  });
}
