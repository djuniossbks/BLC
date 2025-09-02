document.getElementById('year').textContent = new Date().getFullYear();

// Burger menu
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');
if (burger && menu) {
  burger.addEventListener('click', () => {
    const expanded = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!expanded));
    menu.classList.toggle('open');
  });
}

// Counter animation
document.querySelectorAll('.count').forEach((el)=>{
  const target = +el.dataset.target;
  let current = 0;
  const step = Math.max(1, Math.floor(target / 100));
  const i = setInterval(()=>{
    current += step;
    if(current >= target){ current = target; clearInterval(i); }
    el.textContent = current;
  }, 16);
});

// Testimonials carousel (auto + dots)
const carousel = document.getElementById('carousel');
if (carousel){
  const slides = Array.from(carousel.querySelectorAll('.slide'));
  const dotsWrap = document.getElementById('carousel-dots');
  let idx = 0;
  function show(i){
    slides.forEach((s,k)=> s.classList.toggle('active', k===i));
    if(dotsWrap){
      dotsWrap.querySelectorAll('button').forEach((b,k)=> b.classList.toggle('active', k===i));
    }
  }
  slides.forEach((_,k)=>{
    const b = document.createElement('button');
    b.addEventListener('click', ()=>{ idx=k; show(idx); });
    dotsWrap.appendChild(b);
  });
  show(idx);
  setInterval(()=>{ idx=(idx+1)%slides.length; show(idx); }, 4000);
}
