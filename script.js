// Mobile menu
const navToggle = document.getElementById('navToggle');
const menu = document.getElementById('menu');
navToggle?.addEventListener('click', () => menu.classList.toggle('open'));

// Active link on scroll
const sections = [...document.querySelectorAll('section[id]')];
const links = [...document.querySelectorAll('.menu-link')];
const spy = () => {
  const y = window.scrollY + 100;
  let current = 'home';
  for(const s of sections){
    const top = s.offsetTop, end = top + s.offsetHeight;
    if(y >= top && y < end) current = s.id;
  }
  links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
};
window.addEventListener('scroll', spy); spy();

// Typing effect
const roles = ['Frontend Developer', 'นักพัฒนาเว็บ', 'UI/UX Enthusiast'];
let i = 0, j = 0, deleting = false;
const el = document.getElementById('type');
function typeLoop(){
  const word = roles[i % roles.length];
  if(!deleting){
    el.textContent = word.slice(0, j++);
    if(j > word.length + 8){ deleting = true; }
  }else{
    el.textContent = word.slice(0, j--);
    if(j === 0){ deleting = false; i++; }
  }
  setTimeout(typeLoop, deleting ? 50 : 110);
}
typeLoop();

// Reveal on scroll
const io = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add('visible');
  });
}, {threshold:.15});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// Year
document.getElementById('year').textContent = new Date().getFullYear();
