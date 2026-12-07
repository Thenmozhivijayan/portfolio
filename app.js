// Profile views share the existing portfolio and can be switched at any time.
const welcome = document.querySelector('#welcome');
const switchProfile = document.querySelector('#switch-profile');
let activeProfile = 'explorer';
let entering = false;
function applyProfile(profile) {
  activeProfile = profile;
  try { localStorage.setItem('portfolio-profile', profile); } catch {}
  document.body.dataset.profile = profile;
  document.querySelector('#active-profile').textContent = profile[0].toUpperCase() + profile.slice(1);
  // Reset any project filter before applying the new audience's visibility.
  document.querySelector('[data-filter="all"]').click();
  document.querySelectorAll('[data-audiences]').forEach(element => {
    element.hidden = !element.dataset.audiences.split(' ').includes(profile);
  });
  document.querySelectorAll('.brand').forEach(link => {
    link.href = profile === 'client' ? '#client-home' : profile === 'explorer' ? '#explorer-home' : '#home';
  });
}
function openProfiles() {
  if (entering || welcome.open) return;
  try { localStorage.setItem('portfolio-welcome-open', '1'); } catch {}
  welcome.classList.remove('leaving');
  welcome.querySelectorAll('[data-profile]').forEach(button => {
    button.classList.remove('selected');
  });
  welcome.showModal();
  welcome.scrollTop = 0;
  document.body.classList.add('choosing-profile');
}
function enterPortfolio(profile) {
  if (entering) return;
  entering = true;
  applyProfile(profile);
  welcome.classList.add('leaving');
  const finish = () => {
    try { localStorage.removeItem('portfolio-welcome-open'); } catch {}
    welcome.close();
    document.body.classList.remove('choosing-profile');
    welcome.classList.remove('leaving');
    entering = false;
    const heading = document.querySelector(profile === 'client' ? '#client-home h1' : profile === 'explorer' ? '#explorer-home h1' : '.hero h1');
    heading.setAttribute('tabindex', '-1');
    window.scrollTo({ top: 0, behavior: 'instant' });
    heading.focus({ preventScroll: true });
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) finish();
  else setTimeout(finish, 320);
}
if (welcome && typeof welcome.showModal === 'function') {
  switchProfile.addEventListener('click', openProfiles);
  welcome.querySelectorAll('[data-profile]').forEach(button => {
    button.addEventListener('click', () => enterPortfolio(button.dataset.profile));
  });
  welcome.addEventListener('cancel', event => {
    event.preventDefault();
    enterPortfolio(activeProfile);
  });
  let savedProfile = null;
  let welcomeWasOpen = false;
  try { savedProfile = localStorage.getItem('portfolio-profile'); } catch {}
  try { welcomeWasOpen = localStorage.getItem('portfolio-welcome-open') === '1'; } catch {}
  if (savedProfile) {
    // Returning visitor (e.g. a page refresh): keep their chosen profile and
    // current scroll position instead of reopening the welcome picker.
    applyProfile(savedProfile);
  }
  if (welcomeWasOpen || !savedProfile) {
    // Either a brand-new visitor, or someone who refreshed while the
    // profile picker itself was open: show the picker again either way.
    openProfiles();
  }
} else {
  switchProfile.hidden = true;
}
const themeButton=document.querySelector('#theme');
function setTheme(theme){document.documentElement.dataset.theme=theme;themeButton.innerHTML=theme==='dark'?'Light mode <span>☀</span>':'Dark mode <span>☾</span>';themeButton.setAttribute('aria-label',`Switch to ${theme==='dark'?'light':'dark'} theme`);try{localStorage.setItem('portfolio-theme',theme)}catch{}}
try{setTheme(localStorage.getItem('portfolio-theme')||'dark')}catch{setTheme('dark')}
themeButton.addEventListener('click',()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark'));
const roles=['Full-Stack Developer','QA Engineer','Co-founder'];let roleIndex=0;
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)setInterval(()=>{const el=document.querySelector('#role');el.classList.add('changing');setTimeout(()=>{roleIndex=(roleIndex+1)%roles.length;el.textContent=roles[roleIndex];el.classList.remove('changing')},200)},3500);
const doors={dev:['Full-stack builder, Java-first.','I design REST APIs in Java and Spring Boot, then build the interface in React and Node.js — idea, to API, to frontend, to deploy. The E-Commerce Order Management System (REST APIs, MySQL) and E-Car Parking Management System (React, Node.js, MongoDB) are two examples of that flow.'],qa:['Testing is part of the build.','I write backend unit tests with JUnit and Mockito, automate end-to-end workflows with Selenium WebDriver, and test APIs with Postman — backed by Jenkins CI/CD. I care about the details that make a web experience dependable, not just how it looks.'],me:['Curiosity is the constant.','Co-founder of MozhiTech Solutions, building websites for small businesses — shops, clinics, restaurants, and tutors. I also explore ML/GenAI (a Cervical Cancer Diagnosis Model) and data storytelling with Power BI — always learning something new alongside the day-to-day build.']};
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button))});document.querySelectorAll('[data-category]').forEach(card=>card.hidden=button.dataset.filter!=='all'&&card.dataset.category!==button.dataset.filter);document.querySelector('.academic-grid').hidden=button.dataset.filter==='client'}));
const projects={niks:{title:'NikS Cosmetics',category:'Client project · D2C storefront',description:'A cosmetics storefront built with HTML, CSS, and JavaScript. The experience includes a product catalogue, shopping cart, sign-up/login, ratings and reviews, dark/light mode, and a WhatsApp-based order flow.',tags:['HTML','CSS','JavaScript','Signup / Login','Ratings & reviews','WhatsApp orders']},herb:{title:'Mahadharshni Herblab',category:'Client project · E-commerce',description:'An e-commerce site for herbal wellness products across pain relief, hair care, and skin care. Built with React and Node.js/Express, with Razorpay for checkout, Cloudinary for media, and secure checkout with OTP login.',tags:['React','Node.js / Express','Razorpay','Cloudinary','OTP login']},cancer:{title:'Cervical Cancer Diagnosis Model',category:'Academic project · ML / GenAI',description:'An academic project exploring machine learning and generative AI for cervical cancer diagnosis. Contact me to discuss the approach and implementation.',tags:['Machine learning','Generative AI','Academic project']},parking:{title:'E-Car Parking Management System',category:'Academic project',description:'A software engineering project focused on electric-car parking management. Contact me to discuss the design and implementation.',tags:['Software engineering','Parking management']},orders:{title:'E-Commerce Order Management System',category:'Academic project',description:'A software engineering project focused on managing e-commerce orders. Contact me to discuss the design and implementation.',tags:['Software engineering','Order management']}};
const dialog=document.querySelector('#project-dialog');document.querySelectorAll('[data-project]').forEach(button=>button.addEventListener('click',()=>{const p=activeProfile==='client'&&button.dataset.project==='herb'?{...projects.herb,category:'Client project · Live e-commerce store',description:'A live e-commerce website for Mahadharshni Herblab’s pain relief, hair care, and skin care products, with secure checkout and OTP login. Built with React, Node.js/Express, Razorpay, and Cloudinary.'}:projects[button.dataset.project];document.querySelector('#modal-title').textContent=p.title;document.querySelector('#modal-category').textContent=p.category;document.querySelector('#modal-description').textContent=p.description;document.querySelector('#modal-tags').replaceChildren(...p.tags.map(tag=>{const span=document.createElement('span');span.textContent=tag;return span}));dialog.showModal()}));dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
document.querySelector('#copy-email').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('thenmozhivijayan70@gmail.com');document.querySelector('#copy-status').textContent='Email copied.'}catch{document.querySelector('#copy-status').textContent='Please copy: thenmozhivijayan70@gmail.com'}});
