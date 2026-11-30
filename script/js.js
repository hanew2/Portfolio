
gsap.registerPlugin(ScrollTrigger);

// SEC1 - TITLE
const sec1Tl = gsap.timeline({
  scrollTrigger: {
    trigger: ".sec1",
    start: "top 70%",
    toggleActions: "play none none reset"
  }
});

sec1Tl
  .from(".sec1_left #txt", {
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out"
  })
  .from(".sec1_left .cursor", {
    opacity: 0,
    x: -15,
    duration: 0.5
  }, "-=0.3")
  .from(".sec1_left .title_box", {
    y: 25,
    opacity: 0,
    duration: 0.8,
    ease: "power2.out"
  }, "-=0.2")
  .from(".sec1_right > div", {
    y: 20,
    opacity: 0,
    duration: 0.6,
    stagger: 0.2,
    ease: "power2.out"
  }, "-=0.4");


// SEC2 - ABOUT
gsap.from(".sec2_wrap", {
  y: 30,
  opacity: 0,
  duration: 1,
  ease: "power2.out",
  scrollTrigger: {
    trigger: ".sec2",
    start: "top 75%",
    toggleActions: "play none none reset"
  }
});


// WORK
gsap.fromTo(".sec3_works .work",
  {
    x: -30,
    opacity: 0
  },
  {
    x: 0,
    opacity: 1,
    duration: 1,
    stagger: 0.25,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".sec3",
      start: "top 80%",
      toggleActions: "play none none reset"
    }
  }
);


// COVER
gsap.fromTo(".cover_img",
  {
    clipPath: "inset(0% 100% 0% 0%)"
  },
  {
    clipPath: "inset(0% 0% 0% 0%)",
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".sec3",
      start: "top 80%",
      toggleActions: "play none none reset"
    }
  }
);


// SKILLS
gsap.fromTo(".sec4 .skills li",
  {
    scale: 0.6,
    opacity: 0
  },
  {
    scale: 1,
    opacity: 1,
    duration: 0.6,
    stagger: 0.1,
    ease: "back.out(1.7)",
    scrollTrigger: {
      trigger: ".sec4 .skills",
      start: "top 75%",
      toggleActions: "play none none reset"
    }
  }
);


// SCROLLTRIGGER REFRESH
window.addEventListener("load", () => {
  ScrollTrigger.refresh();
});



// 이름 색상 스크롤
const filled = document.querySelector(".filled");
const FILL_DURATION = 1500; // 시간

let filling = false;
let leftTop = window.scrollY > 0; // 맨 위를 벗어난 적이 있는지

document.documentElement.style.scrollbarGutter = "stable"; // 화면 흔들림 방지

function setFill(p) {
  filled.style.clipPath = `inset(0 ${(1 - p) * 100}% 0 0)`;
}

function fillName() {
  filling = true;
  const start = performance.now();

  function step(now) {
    const t = Math.min(1, (now - start) / FILL_DURATION);
    setFill(1 - Math.pow(1 - t, 3)); // 빠르게 시작해서 부드럽게 끝남

    if (t < 1) {
      requestAnimationFrame(step);
    } else {
      filling = false;
    }
  }
  requestAnimationFrame(step);
}

// 처음 상태: 맨 위면 비워두고 자동으로 채움, 내려가 있으면 채워진 상태
setFill(leftTop ? 1 : 0);
if (!leftTop) setTimeout(fillName, 500);

// 맨 위로 돌아오면 비우고 다시 채움
window.addEventListener("scroll", () => {
  if (filling) return;

  if (window.scrollY > 0) {
    leftTop = true;
  } else if (leftTop) {
    leftTop = false;
    setFill(0);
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
// About 아코디언은 태블릿(1024px 이하)부터 적용
const mqTablet = window.matchMedia('(max-width: 1024px)');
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
    if (!mqTablet.matches) return;
    const open = h.classList.toggle('open');
    h.setAttribute('aria-expanded', open);
  };
  h.addEventListener('click', toggle);
  h.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); }
  });
});

// 화면 폭이 바뀔 때(회전, 창 크기 조절) 구조 전환
function syncWorks() {
  if (mqMobile.matches) {
    projectItems.forEach((i) => { i.setAttribute('role', 'button'); i.tabIndex = 0; });
    renderMobile();
  } else {
    sec3Body.appendChild(coverWrap);
    coverSlot.remove();
    projectItems.forEach((i) => {
      i.classList.remove('is-open');
      ['role', 'tabindex', 'aria-expanded'].forEach((a) => i.removeAttribute(a));
    });
  }
}

function syncAbout() {
  if (mqTablet.matches) {
    aboutHeads.forEach((h) => {
      h.setAttribute('role', 'button');
      h.tabIndex = 0;
      h.setAttribute('aria-expanded', h.classList.contains('open'));
    });
  } else {
    aboutHeads.forEach((h) => ['role', 'tabindex', 'aria-expanded'].forEach((a) => h.removeAttribute(a)));
  }
}

mqMobile.addEventListener('change', syncWorks);
mqTablet.addEventListener('change', syncAbout);
syncWorks();
syncAbout();