// Mobile menu
function toggleMenu(){
  document.querySelector('.nav-links').classList.toggle('open');
}

// Range slider gradient
function updateRange(el){
  const pct=((el.value-el.min)/(el.max-el.min)*100).toFixed(1);
  el.style.background=`linear-gradient(to right,var(--blue) ${pct}%,var(--border) ${pct}%)`;
}

// Calculator core
function calcRata(suma,luni,dobPct){
  const r=dobPct/100/12;
  if(r===0) return suma/luni;
  return suma*r*Math.pow(1+r,luni)/(Math.pow(1+r,luni)-1);
}
function fmt(n){return Math.round(n).toLocaleString('ro-RO');}

// FAQ toggle
document.addEventListener('click',function(e){
  const q=e.target.closest('.faq-q');
  if(!q) return;
  q.parentElement.classList.toggle('open');
});

// Smooth scroll
document.addEventListener('DOMContentLoaded',function(){
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click',function(e){
      const t=document.querySelector(this.getAttribute('href'));
      if(t){e.preventDefault();t.scrollIntoView({behavior:'smooth'});}
    });
  });
});
