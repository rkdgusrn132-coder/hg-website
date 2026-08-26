const roadmapData = {
  ai: {
    title: "AI/Codex 자동화",
    description: "반복 업무를 줄이고, AI 도구로 코딩과 문서 작업을 함께 자동화하는 흐름입니다.",
    link: "https://www.youtube.com/@yalco-coding",
    steps: [
      ["문제 찾기", "반복되는 업무와 자동화 대상을 고릅니다."],
      ["도구 연결", "Codex와 AI 코딩 도구의 역할을 나눕니다."],
      ["작게 실행", "10분 실습으로 첫 자동화 흐름을 만듭니다."],
      ["검증하기", "권한, 데이터, 결과물 체크리스트로 안정화합니다."],
    ],
  },
  web: {
    title: "웹개발 입문",
    description: "HTML, CSS, JavaScript로 보이는 결과물을 만들며 웹의 기본기를 익히는 경로입니다.",
    link: "https://www.yalco.kr/",
    steps: [
      ["화면 만들기", "HTML로 구조를 세우고 의미 있는 마크업을 익힙니다."],
      ["모양 잡기", "CSS로 반응형 레이아웃과 시각 질서를 만듭니다."],
      ["움직임 넣기", "JavaScript로 상태와 상호작용을 연결합니다."],
      ["배포하기", "GitHub와 배포 흐름으로 첫 결과물을 공유합니다."],
    ],
  },
  practice: {
    title: "실무 개발 기본기",
    description: "Git, React, TypeScript, Node.js처럼 오래 쓰는 도구를 실무 흐름 안에서 정리합니다.",
    link: "https://www.youtube.com/@yalco-coding",
    steps: [
      ["협업 루틴", "Git과 GitHub로 작업 단위를 작게 나눕니다."],
      ["앱 구조", "컴포넌트, 상태, API 흐름을 한 화면으로 연결합니다."],
      ["타입과 테스트", "AI가 만든 코드도 검증 가능한 형태로 다듬습니다."],
      ["운영 감각", "배포, 로그, 리팩토링 기준을 함께 익힙니다."],
    ],
  },
  cs: {
    title: "CS 개념 정리",
    description: "자료구조, 알고리즘, 객체지향, 디자인 패턴을 암기보다 이해 중심으로 정리합니다.",
    link: "https://www.yalco.kr/",
    steps: [
      ["그림으로 보기", "추상적인 개념을 시각화로 먼저 잡습니다."],
      ["코드로 확인", "작은 예제로 동작 방식을 직접 따라갑니다."],
      ["비교하기", "언제 어떤 구조와 패턴이 맞는지 구분합니다."],
      ["면접 연결", "설명 가능한 언어로 개념을 다시 정리합니다."],
    ],
  },
};

const tabButtons = document.querySelectorAll(".tab-button");
const titleEl = document.querySelector("[data-roadmap-title]");
const descriptionEl = document.querySelector("[data-roadmap-description]");
const stepsEl = document.querySelector("[data-roadmap-steps]");
const linkEl = document.querySelector("[data-roadmap-link]");
const filterButtons = document.querySelectorAll(".filter-button");
const contentCards = document.querySelectorAll(".content-card");

function renderRoadmap(key) {
  const roadmap = roadmapData[key];

  titleEl.textContent = roadmap.title;
  descriptionEl.textContent = roadmap.description;
  linkEl.href = roadmap.link;
  stepsEl.innerHTML = roadmap.steps
    .map(([label, detail]) => `<li><strong>${label}</strong><span>${detail}</span></li>`)
    .join("");

  tabButtons.forEach((button) => {
    const isActive = button.dataset.tab === key;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-selected", String(isActive));
  });
}

function filterContent(category) {
  filterButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.filter === category);
  });

  contentCards.forEach((card) => {
    const shouldShow = category === "all" || card.dataset.category === category;
    card.hidden = !shouldShow;
  });
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    renderRoadmap(button.dataset.tab);
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterContent(button.dataset.filter);
  });
});

document.querySelectorAll(".js-jump-tab").forEach((button) => {
  button.addEventListener("click", () => {
    renderRoadmap(button.dataset.targetTab);
    document.querySelector("#paths").scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

renderRoadmap("ai");
