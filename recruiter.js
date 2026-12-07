// Enter a full-screen room and return to the exact door and scroll position.
const room = document.querySelector('#door-room');
const doorSection = document.querySelector('#about');
const reducedRecruiterMotion = matchMedia('(prefers-reduced-motion: reduce)');
const roomDetails = {
  dev: {label:'01 / THE DEVELOPER', mark:'</>', skills:['Java & Spring Boot','React & Node.js','REST APIs','MySQL & MongoDB']},
  qa: {label:'02 / THE QA ENGINEER', mark:'✓', skills:['JUnit & Mockito','Selenium WebDriver','Postman','Jenkins CI/CD']},
  me: {label:'03 / THE PERSON', mark:'✳', skills:['MozhiTech Solutions','Curiosity & collaboration','ML / GenAI','Power BI']}
};
let roomOpener = null, roomScroll = 0, roomTimer = null, roomEntering = false;
function returnToDoors() {
  clearTimeout(roomTimer);
  roomEntering = false;
  if (room.open) room.close();
  document.body.classList.remove('inside-door');
  doorSection.classList.remove('entering-door');
  if (roomOpener) {
    roomOpener.classList.remove('open');
    roomOpener.setAttribute('aria-expanded','false');
    window.scrollTo({top:roomScroll,behavior:'instant'});
    roomOpener.focus({preventScroll:true});
  }
}
document.querySelectorAll('[data-door]').forEach(button => button.addEventListener('click', () => {
  if (roomEntering || room.open) return;
  roomOpener=button; roomScroll=window.scrollY; roomEntering=true;
  const key=button.dataset.door, details=roomDetails[key];
  room.dataset.room=key;
  document.querySelector('#room-label').textContent=details.label;
  document.querySelector('#room-title').textContent=doors[key][0];
  document.querySelector('#room-description').textContent=doors[key][1];
  room.querySelector('.room-mark').textContent=details.mark;
  room.querySelector('.room-skills').replaceChildren(...details.skills.map(text=>{const span=document.createElement('span');span.textContent=text;return span;}));
  const rect=button.getBoundingClientRect(), sectionRect=doorSection.getBoundingClientRect();
  doorSection.style.setProperty('--entry-x',`${rect.left+rect.width/2-sectionRect.left}px`);
  doorSection.style.setProperty('--entry-y',`${rect.top+rect.height/2-sectionRect.top}px`);
  button.classList.add('open');button.setAttribute('aria-expanded','true');
  document.body.classList.add('inside-door');
  const showRoom=()=>{roomEntering=false;room.showModal();room.scrollTop=0;doorSection.classList.remove('entering-door');};
  if(reducedRecruiterMotion.matches) showRoom();
  else {doorSection.classList.add('entering-door');roomTimer=setTimeout(showRoom,620);}
}));
room.addEventListener('click',returnToDoors);
room.addEventListener('cancel',event=>{event.preventDefault();returnToDoors();});
room.addEventListener('close',()=>{if(document.body.classList.contains('inside-door'))returnToDoors();});
document.addEventListener('keydown',event=>{if(event.key==='Escape'&&roomEntering){event.preventDefault();returnToDoors();}});

// The original milestones remain readable; scrolling brings one chapter forward.
const storyCards = [...document.querySelectorAll('#journey .timeline article')];
const storyYear = document.querySelector('#journey .big-year');
const chapterYears = ['NOW','2024','2026','2025','100+','2021','2019'];
storyCards.forEach((card,index)=>{card.dataset.chapterYear=chapterYears[index]||'2026';});
let storyFrame = 0;
function updateStoryDepth() {
  storyFrame=0;
  if(document.querySelector('#journey').hidden)return;
  let closest=null, distance=Infinity;
  storyCards.forEach(card=>{
    const r=card.getBoundingClientRect();
    if(r.bottom>0 && r.top<window.innerHeight){const d=Math.abs(r.top+r.height/2-window.innerHeight*.55);if(d<distance){distance=d;closest=card;}}
  });
  if(!closest)return;
  storyCards.forEach(card=>card.classList.toggle('chapter-active',card===closest));
  storyYear.textContent=closest.dataset.chapterYear;
}
function queueStoryDepth(){if(!storyFrame)storyFrame=requestAnimationFrame(updateStoryDepth);}
window.addEventListener('scroll',queueStoryDepth,{passive:true});
window.addEventListener('resize',queueStoryDepth);
new MutationObserver(queueStoryDepth).observe(document.querySelector('#journey'),{attributes:true,attributeFilter:['hidden']});
queueStoryDepth();
