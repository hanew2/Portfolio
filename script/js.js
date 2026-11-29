// 마우스 효과
const mouseGlow = document.querySelector('.mouse_glow');

if (mouseGlow) document.addEventListener('mousemove', (e) => {
  mouseGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
});

// 이름 색상 스크롤
const filled = document.querySelector(".filled");
const FILL_DURATION = 1500; // 시간

let filling = false;
let done = window.scrollY > 0; // 새로고침 시 이미 내려가 있으면 채워진 상태

document.documentElement.style.scrollbarGutter = "stable"; // 화면 흔들림 방지

function setFill(p) {
  filled.style.clipPath = `inset(0 ${(1 - p) * 100}% 0 0)`;
}

function fillName() {
  filling = true;
  document.documentElement.style.overflow = "hidden";
  const start = performance.now();

  function step(now) {
    const t = Math.min(1, (now - start) / FILL_DURATION);
    setFill(1 - Math.pow(1 - t, 3)); // 빠르게 시작해서 부드럽게 끝남

    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      document.documentElement.style.overflow = ""; // 잠금 해제
      filling = false;
    }
  }
  requestAnimationFrame(step);
}

setFill(done ? 1 : 0);

// 터치 기기: 스크롤을 가로채지 않고, 로드 후 자동으로 채움
const isTouch = window.matchMedia("(hover: none)").matches;
if (isTouch && !done) {
  done = true;
  setTimeout(fillName, 500);
}

window.addEventListener("scroll", () => {
  if (filling || isTouch) return;

  if (window.scrollY === 0) {
    done = false; // 맨 위로 돌아오면 초기화
    setFill(0);
  } else if (!done) {
    done = true; // 처음 내려가는 순간
    window.scrollTo({ top: 0, behavior: "instant" });
    fillName();
  }
}, { passive: true });

// 헤더 스크롤
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.classList.add('show');
  } else {
    header.classList.remove('show');
  }
});

// WORK 각 웹페이지 변경
const filterBtns = document.querySelectorAll('.filterBtn');
let activeCategory = 'ALL';
const projectItems = document.querySelectorAll('.work');


// 프로젝트 데이터
const projectData = {
  'NCT WISH': {
    path: '~/works/NCTWISH',
    image: 'img/wish2.png',
    imageMo: 'img/wish3.png',   // 모바일 이미지
    type: 'Personal Project',
    title: 'NCT WISH',
    description: '아이돌 공식 웹사이트',
    comment: '// 아이돌 공식 웹사이트',
    design: '"Figma"',
    stack: '"HTML5", "CSS3", "JavaScript"',
    role: '"100% (기획 · 디자인 · 퍼블리싱)"',
    point: '"반응형 웹사이트 및 인터랙션 구현"',
    link: 'https://hanew2.github.io/NCTWISH/'
  },

  'Visit Korea': {
    path: '~/works/VISITKOREA',
    image: 'img/visitKorea.png',
    type: 'Personal Project',
    title: 'Visit Korea',
    description: '프로젝트 설명',
    comment: '// 프로젝트 설명',
    design: '"Figma"',
    stack: '"HTML5", "CSS3", "JavaScript", "Swiper"',
    role: '"클론70%, 리디자인30%"',
    point: '"메인페이지 2섹션 리디자인"',
    link: '#'
  },

  'MONOAK': {
    path: '~/works/MONOAK',
    image: 'img/monoak.png',
    type: 'Personal Project',
    title: 'MONOAK',
    description: '프로젝트 설명',
    comment: '// 프로젝트 설명',
    design: '"Figma"',
    stack: '"HTML5", "CSS3", "JavaScript"',
    role: '"100% (기획 · 디자인 · 퍼블리싱)"',
    point: '"주요 구현 내용"',
    link: '#'
  },

  'YESKEY': {
    path: '~/works/YESKEY',
    image: 'img/yeskey.png',
    type: 'Personal Project',
    title: 'YESKEY',
    description: '프로젝트 설명',
    comment: '// 프로젝트 설명',
    design: '"Figma"',
    stack: '"HTML5", "CSS3", "JavaScript"',
    role: '"100% (기획 · 디자인 · 퍼블리싱)"',
    point: '"주요 구현 내용"',
    link: '#'
  },

  'NETFLIX': {
    path: '~/works/NETFLIX',
    image: 'img/netflix.png',
    type: 'Personal Project',
    title: 'NETFLIX',
    description: '프로젝트 설명',
    comment: '// 프로젝트 설명',
    design: '"Figma"',
    stack: '"HTML5", "CSS3", "JavaScript"',
    role: '"100% (기획 · 디자인 · 퍼블리싱)"',
    point: '"주요 구현 내용"',
    link: '#'
  },

  'TRAVEL U': {
    path: '~/works/TRAVELU',
    image: 'img/travelU.png',
    type: 'Personal Project',
    title: 'TRAVEL U',
    description: '프로젝트 설명',
    comment: '// 프로젝트 설명',
    design: '"Blender"',
    stack: '"3D DESIGN"',
    role: '"100% 제작"',
    point: '"주요 구현 내용"',
    link: '#'
  },

    'TRAVELOCITY': {
    path: '~/works/TRAVELOCITY',
    image: 'img/travelocity.png',
    type: 'Personal Project',
    title: 'TRAVELOCITY',
    description: '프로젝트 설명',
    comment: '// 프로젝트 설명',
    design: '"Blender"',
    stack: '"3D DESIGN"',
    role: '"100% 제작"',
    point: '"모델링", "텍스쳐링", "리깅"',
    link: '#'
  },

  'WICHU': {
    path: '~/works/WICHU',
    image: 'img/wichu.png',
    type: 'Personal Project',
    title: 'HOTEL',
    description: '프로젝트 설명',
    comment: '// 프로젝트 설명',
    design: '"Blender"',
    stack: '"3D DESIGN"',
    role: '"100% 제작"',
    point: '"주요 구현 내용"',
    link: '#'
  }
};


let currentProjectName = 'NCT WISH';
let currentMode = 'pc';

// 오른쪽 프로젝트 상세 내용 변경
function updateProject(projectName) {
  const data = projectData[projectName];

  if (!data) return;

  currentProjectName = projectName;

  // MO 상태이고 모바일 이미지가 있으면 모바일 이미지, 아니면 PC 이미지
  const image = (currentMode === 'mo' && data.imageMo) ? data.imageMo : data.image;

  document.querySelector('#projectImage').src = image;
  document.querySelector('.cover_img').classList.toggle('mo', currentMode === 'mo' && !!data.imageMo);
  document.querySelector('#coverPath').textContent = data.path;
  document.querySelector('#projectType').textContent = data.type;
  document.querySelector('#projectTitle').textContent = data.title;
  document.querySelector('#projectDescription').textContent = data.description;
  document.querySelector('#projectComment').textContent = data.comment;
  document.querySelector('#projectDesign').textContent = data.design;
  document.querySelector('#projectStack').textContent = data.stack;
  document.querySelector('#projectRole').textContent = data.role;
  document.querySelector('#projectPoint').textContent = data.point;
  document.querySelector('#projectLink').href = data.link;
}


// 왼쪽 프로젝트 클릭
projectItems.forEach((item) => {
  item.addEventListener('mouseenter', () => {
    if (mqMobile.matches) return; // 모바일은 탭(click)으로 동작
    updateProject(item.dataset.project);
  });
});


// 카테고리 필터
filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterBtns.forEach((btn) => {
      btn.classList.remove('active');
    });

    btn.classList.add('active');
    activeCategory = btn.textContent.trim();

    let firstVisibleProject = null;

    projectItems.forEach((item) => {
      if (activeCategory === 'ALL' || item.dataset.category === activeCategory) {
        item.style.display = '';

        if (!firstVisibleProject) {
          firstVisibleProject = item;
        }
      } else {
        item.style.display = 'none';
      }
    });

    if (firstVisibleProject) {
      updateProject(firstVisibleProject.dataset.project);
    }
    if (mqMobile.matches) { coverOpen = true; renderMobile(); }
  });
});
// 처음 화면에 NCT WISH 표시
updateProject('NCT WISH');

// PC / MO 버튼
const pcBtn = document.querySelector('#pc');
const moBtn = document.querySelector('#mo');

pcBtn.addEventListener('click', () => {
  currentMode = 'pc';
  pcBtn.classList.add('on');
  moBtn.classList.remove('on');
  updateProject(currentProjectName);
});

moBtn.addEventListener('click', () => {
  currentMode = 'mo';
  moBtn.classList.add('on');
  pcBtn.classList.remove('on');
  updateProject(currentProjectName);
});


// 메일주소 복사
document.querySelectorAll('.copy_mail').forEach((btn) => {
  btn.addEventListener('click', async (e) => {
    e.preventDefault();
    const span = btn.querySelector('span');
    const original = span.dataset.text;

    await navigator.clipboard.writeText(btn.dataset.copy)
    span.dataset.text = '복사됨!'

    setTimeout(() => {
      span.dataset.text = original;
    }, 1500)
  });
});

/* ===== 모바일(768px 이하) 전용 동작 ===== */
const mqMobile = window.matchMedia('(max-width: 768px)');
const sec3Body = document.querySelector('.sec3_body');
const coverWrap = document.querySelector('.cover_wrap');
const coverSlot = document.createElement('li'); // 펼친 상세가 들어갈 자리
coverSlot.className = 'cover_slot';
coverSlot.hidden = true;
let coverOpen = true;

function renderMobile() {
  const item = [...projectItems].find((i) => i.dataset.project === currentProjectName);
  projectItems.forEach((i) => {
    const on = coverOpen && i === item;
    i.classList.toggle('is-open', on);
    i.setAttribute('aria-expanded', on);
  });
  if (coverOpen && item) {
    item.after(coverSlot);
    coverSlot.appendChild(coverWrap);
    coverSlot.hidden = false;
  } else {
    coverSlot.hidden = true;
  }
}

// 프로젝트 탭 → 그 항목 아래에 상세가 펼쳐짐 (같은 항목을 다시 누르면 닫힘)
projectItems.forEach((item) => {
  item.addEventListener('click', () => {
    if (!mqMobile.matches) return;
    const name = item.dataset.project;
    if (coverOpen && name === currentProjectName) {
      coverOpen = false;
      renderMobile();
      return;
    }
    coverOpen = true;
    updateProject(name);
    renderMobile();
    requestAnimationFrame(() => item.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  });
  item.addEventListener('keydown', (e) => {
    if (mqMobile.matches && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      item.click();
    }
  });
});

// About: Education / Activities 아코디언
const aboutHeads = document.querySelectorAll('.education, .activities');
aboutHeads.forEach((h) => {
  const toggle = () => {
    if (!mqMobile.matches) return;
    const open = h.classList.toggle('open');
    h.setAttribute('aria-expanded', open);
  };
  h.addEventListener('click', toggle);
  h.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
  });
});

// 화면 폭이 바뀔 때(회전, 창 크기 조절) PC/모바일 구조 전환
function syncLayout() {
  if (mqMobile.matches) {
    projectItems.forEach((i) => { i.setAttribute('role', 'button'); i.tabIndex = 0; });
    aboutHeads.forEach((h) => { h.setAttribute('role', 'button'); h.tabIndex = 0; h.setAttribute('aria-expanded', h.classList.contains('open')); });
    renderMobile();
  } else {
    sec3Body.appendChild(coverWrap);
    coverSlot.remove();
    projectItems.forEach((i) => {
      i.classList.remove('is-open');
      ['role', 'tabindex', 'aria-expanded'].forEach((a) => i.removeAttribute(a));
    });
    aboutHeads.forEach((h) => ['role', 'tabindex', 'aria-expanded'].forEach((a) => h.removeAttribute(a)));
  }
}
mqMobile.addEventListener('change', syncLayout);
syncLayout();
