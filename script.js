// ---- MOBILE MENU ----
function openMobileMenu() {
  document.getElementById('mobile-menu').classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMobileMenu() {
  document.getElementById('mobile-menu').classList.remove('open');
  document.body.style.overflow = '';
}

// ---- DATA ----
const projects = [
  { id:1, name:"Competancy Certificate", shortDesc:"A comprehensive certificate generation website for employees to validate and showcase their skills.", color:"linear-gradient(135deg,#0f1b35,#1a3a5c)", icon:"🎓", img:"Competancy_certificate.jpeg", tags:["Angular",".NET","JWT"], fullDesc:"This enterprise application serves as an automated certificate generation and validation system for employees. Built with an Angular frontend and a robust .NET backend, it allows HR admins to easily issue, track, and manage competency certificates. Secure access is ensured via JWT authentication.", challenge:"Handling secure, scalable generation of high-quality PDF certificates on the fly while ensuring tamper-proof validation.", outcome:"Streamlined the internal certification process, reducing manual HR workload by 80%.", year:"2024", role:"Full-Stack Developer", stack:"Angular, .NET, JWT, SQL Server", status:"Live", github:"https://github.com/Harini-narayanasamy/Competancy_Certificate_Backend" },
  { id:2, name:"SaveKaro", shortDesc:"A modern banking platform featuring AI-driven analytics to monitor spending and maximize savings.", color:"linear-gradient(135deg,#1a0d30,#3d1a6e)", icon:"💳", img:"Savekaro.png", tags:["React","Node","SQL"], fullDesc:"SaveKaro is an intelligent banking platform designed to help users take control of their finances. It features a sleek React dashboard that visualizes spending habits and provides personalized, AI-powered insights to help users save more effectively. The backend is powered by Node.js and SQL for robust transaction handling.", challenge:"Aggregating complex financial data and rendering smooth, real-time AI analytics without performance bottlenecks.", outcome:"Increased average user savings by 15% in the first three months of beta testing.", year:"2024", role:"Product Engineer", stack:"React, Node.js, SQL, Recharts", status:"Live", github:"https://github.com/Harini-narayanasamy" },
  { id:3, name:"Tamil Pesuvom", shortDesc:"An interactive mobile app dedicated to helping users learn and master the Tamil language.", color:"linear-gradient(135deg,#0d2318,#0e4d2e)", icon:"🗣️", img:"Tamil_pesuvom.jpeg", tags:["Flutter","Node","Cloud"], fullDesc:"Tamil Pesuvom brings language learning to your fingertips with engaging lessons, audio pronunciations, and interactive quizzes. Built cross-platform with Flutter, it offers a native feel on both iOS and Android. User progress is synced seamlessly using a Node.js backend hosted on the Cloud.", challenge:"Creating an offline-first experience with seamless background syncing for thousands of audio assets.", outcome:"Reached 10,000+ active learners with a 4.9-star store rating.", year:"2023", role:"Mobile Developer", stack:"Flutter, Node.js, Cloud Storage", status:"Live", github:"https://github.com/Harini-narayanasamy/Tamil" },
  { id:4, name:"Plant Disease Prediction", shortDesc:"A machine learning application that accurately diagnoses plant diseases from leaf images.", color:"linear-gradient(135deg,#1a1200,#3d2d00)", icon:"🌿", img:"plant_diease.jpeg", tags:["Python","OpenCV","Numpy"], fullDesc:"This AI-powered tool empowers farmers and botanists by instantly predicting plant diseases from a single leaf photo. Utilizing OpenCV for image processing and a custom-trained machine learning model in Python, it detects early signs of blight, rust, and other common ailments to prevent crop loss.", challenge:"Optimizing the image processing pipeline to run fast enough for near-instant predictions on standard mobile cameras.", outcome:"Achieved 96% prediction accuracy on the primary test dataset.", year:"2023", role:"ML Engineer", stack:"Python, OpenCV, Numpy, Scikit-Learn", status:"Live", github:"https://github.com/Harini-narayanasamy/Plant-disease-app", live:"https://plant-disease-ami43z3bd-harinis-projects-7007700a.vercel.app" }
];

// ---- RENDER PROJECT STRIP (removed — replaced by video showcase) ----

// ---- RENDER PROJECT GRID ----
const grid = document.getElementById('projects-grid');
projects.forEach((p, i) => {
  const card = document.createElement('a');
  card.className = 'project-card reveal';
  card.href = '#';
  card.style.animationDelay = (i * 0.08) + 's';
  const imgHTML = p.img
    ? `<img class="project-img" src="${p.img}" alt="${p.name}" loading="lazy">`
    : `<div class="project-img-placeholder" style="background:${p.color}">${p.icon}</div>`;
  card.innerHTML = `${imgHTML}<div class="project-body"><div class="project-tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div><div class="project-name">${p.name}</div><p class="project-desc">${p.shortDesc}</p><span class="project-link">View project <svg class="project-arrow" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></span></div>`;
  card.addEventListener('click', e => { e.preventDefault(); showDetail(p); });
  grid.appendChild(card);
});

// ---- DETAIL PAGE ----
function showDetail(p) {
  const imgHTML = p.img
    ? `<img src="${p.img}" alt="${p.name}">`
    : `<div class="detail-image-inner" style="background:${p.color}">${p.icon}</div>`;
  document.getElementById('detail-content').innerHTML = `
    <div class="detail-hero">
      <button class="back-btn" onclick="showMain()"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 12H5M12 19l-7-7 7-7"/></svg> Back to projects</button>
      <div class="detail-tags">${p.tags.map(t=>`<span class="tag">${t}</span>`).join('')}</div>
      <h1 class="detail-title">${p.name}</h1>
      <p class="detail-sub">${p.shortDesc}</p>
      <div class="detail-image">${imgHTML}</div>
    </div>
    <div class="detail-body">
      <div>
        <div class="detail-section-title">Overview</div>
        <p class="detail-text">${p.fullDesc.replace(/\n/g,'<br><br>')}</p>
        <div class="detail-section-title">The Challenge</div>
        <p class="detail-text">${p.challenge}</p>
        <div class="detail-section-title">Outcome</div>
        <p class="detail-text">${p.outcome}</p>
      </div>
      <div>
        <div class="detail-sidebar-card">
          <div class="footer-col-title" style="margin-bottom:14px">Project Info</div>
          <div class="detail-meta-row"><span class="detail-meta-label">Year</span><span class="detail-meta-val">${p.year}</span></div>
          <div class="detail-meta-row"><span class="detail-meta-label">Status</span><span class="detail-meta-val">${p.status}</span></div>
          <div class="detail-meta-row"><span class="detail-meta-label">Stack</span><span class="detail-meta-val" style="text-align:right;max-width:160px">${p.stack}</span></div>
        </div>
        ${p.live ? `<a href="${p.live}" target="_blank" class="btn-yellow" style="width:100%;border:none;display:block;padding:14px;text-align:center;cursor:pointer;margin-bottom:12px;text-decoration:none">View Project →</a>` : ''}
        <a href="${p.github}" target="_blank" class="btn-yellow" style="width:100%;border:none;display:block;padding:14px;text-align:center;cursor:pointer;background:transparent;border:1px solid var(--y);color:var(--y);text-decoration:none">View on GitHub →</a>
      </div>
    </div>`;
  document.getElementById('main-page').classList.remove('active');
  document.getElementById('detail-page').classList.add('active');
  window.scrollTo({ top:0, behavior:'smooth' });
}

function showMain() {
  document.getElementById('detail-page').classList.remove('active');
  document.getElementById('main-page').classList.add('active');
  window.scrollTo({ top:0, behavior:'smooth' });
}

// ---- PARTICLE CANVAS ----
const canvas = document.getElementById('hero-canvas');
if (canvas) {
  const ctx = canvas.getContext('2d');
  let W, H, particles = [];
  function resize() { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; }
  resize();
  window.addEventListener('resize', () => { resize(); init(); });
  function Particle() { this.x=Math.random()*W; this.y=Math.random()*H; this.vx=(Math.random()-.5)*.35; this.vy=(Math.random()-.5)*.35; this.r=Math.random()*1.4+.4; this.a=Math.random()*.45+.1; }
  function init() { particles=[]; const n=Math.floor(W*H/9000); for(let i=0;i<n;i++) particles.push(new Particle()); }
  init();
  let mouse={x:W/2,y:H/2};
  document.addEventListener('mousemove', e=>{ mouse.x=e.clientX; mouse.y=e.clientY; });
  function draw() {
    ctx.clearRect(0,0,W,H);
    particles.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0)p.x=W; if(p.x>W)p.x=0;
      if(p.y<0)p.y=H; if(p.y>H)p.y=0;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=`rgba(204,255,0,${p.a})`; ctx.fill();
    });
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const a=particles[i],b=particles[j],d=Math.hypot(a.x-b.x,a.y-b.y);
        if(d<120){ ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.strokeStyle=`rgba(204,255,0,${.06*(1-d/120)})`; ctx.lineWidth=.5; ctx.stroke(); }
      }
      const a=particles[i],d=Math.hypot(a.x-mouse.x,a.y-mouse.y);
      if(d<150){ ctx.beginPath(); ctx.moveTo(a.x,a.y); ctx.lineTo(mouse.x,mouse.y); ctx.strokeStyle=`rgba(204,255,0,${.1*(1-d/150)})`; ctx.lineWidth=.5; ctx.stroke(); }
    }
    requestAnimationFrame(draw);
  }
  draw();
}

// ---- CURSOR ----
const cur = document.getElementById('cursor');
const ring = document.getElementById('cursor-ring');
let rx=0,ry=0;
document.addEventListener('mousemove', e => {
  cur.style.left=e.clientX+'px'; cur.style.top=e.clientY+'px';
  rx+=(e.clientX-rx)*.12; ry+=(e.clientY-ry)*.12;
});
(function animRing(){ ring.style.left=rx+'px'; ring.style.top=ry+'px'; requestAnimationFrame(animRing); })();
document.querySelectorAll('a,button,.strip-card').forEach(el=>{
  el.addEventListener('mouseenter',()=>{cur.style.width='18px';cur.style.height='18px';});
  el.addEventListener('mouseleave',()=>{cur.style.width='10px';cur.style.height='10px';});
});

// ---- VIDEO SHOWCASE (removed — using CSS marquee & autoplay) ----


// ---- SCROLL REVEAL (sections) ----
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    } else {
      e.target.classList.remove('visible');
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ---- CARD SCROLL ANIMATIONS (staggered) ----
const cardObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    const card = entry.target;
    if (entry.isIntersecting) {
      const delay = card.dataset.delay || 0;
      setTimeout(() => {
        card.classList.add('in');
      }, delay);
    } else {
      card.classList.remove('in');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

// Assign staggered delays and observe all project cards
function initCardAnimations() {
  document.querySelectorAll('.project-card').forEach((card, i) => {
    card.classList.add('card-anim');
    card.dataset.delay = (i % 3) * 110; // stagger within each row
    cardObserver.observe(card);
  });
}
// Run after cards are rendered by JS
setTimeout(initCardAnimations, 50);

// ---- (old strip entrance animation removed — replaced by video showcase) ----
