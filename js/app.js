(() => {
 const $ = id => document.getElementById(id);
 const updateClock = () => {
  const now = new Date(), h = now.getHours();
  let phrase = '¡Buenas noches!', icon = '🌙';
  if (h >= 5 && h < 12) { phrase = '¡Buenos días!'; icon = '🌅'; }
  else if (h >= 12 && h < 19) { phrase = '¡Buenas tardes!'; icon = '☀️'; }
  const g=$('greeting'), e=$('greetingEmoji'), d=$('currentDate'), t=$('currentTime'), y=$('copyrightYear');
  if(g) g.textContent=phrase; if(e) e.textContent=icon;
  if(d) d.textContent=new Intl.DateTimeFormat('es-MX',{weekday:'long',day:'numeric',month:'long',year:'numeric'}).format(now);
  if(t) t.textContent=new Intl.DateTimeFormat('es-MX',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true}).format(now);
  if(y) y.textContent=now.getFullYear();
 };
 updateClock(); setInterval(updateClock,1000);
 const robot=$('robotAssistant'), bubble=$('robotBubble');
 if(robot && bubble){
  const messages=['¿Te interesa algo? ¡Mándame un mensaje! 👋','¿Te gustó algún producto? Miguel puede darte más información. 🥤','¿Quieres conocer más detalles? ¡Estoy para ayudarte! ✨','¿Ya encontraste tu favorito? Escríbele a Miguel. 💬','¡Hola! Si algo llamó tu atención, mándame un mensajito. 😊'];
  let last=-1;
  const show=()=>{let n=Math.floor(Math.random()*messages.length);if(n===last)n=(n+1)%messages.length;last=n;bubble.textContent=messages[n];robot.classList.add('visible');setTimeout(()=>robot.classList.remove('visible'),11000);};
  setTimeout(show,6500);setInterval(show,31000);
 }
 const grid=document.querySelector('.products-grid');
 if(grid){
  const flip=(button,on)=>{
   const card=button.closest('.ticket-card');if(!card)return;
   card.classList.toggle('is-flipped',on);
   button.setAttribute('aria-pressed',String(on));
  };
  grid.querySelectorAll('.ticket-front .flip-button').forEach(button=>{
   button.setAttribute('aria-pressed','false');
   button.addEventListener('pointerdown',event=>{
    if(event.button!==undefined&&event.button!==0)return;
    event.preventDefault();flip(button,true);
    if(button.setPointerCapture&&event.pointerId!==undefined)button.setPointerCapture(event.pointerId);
   });
   const release=()=>flip(button,false);
   button.addEventListener('pointerup',release);
   button.addEventListener('pointercancel',release);
   button.addEventListener('lostpointercapture',release);
   button.addEventListener('blur',release);
   button.addEventListener('keydown',event=>{if(event.code==='Space'||event.code==='Enter'){event.preventDefault();flip(button,true);}});
   button.addEventListener('keyup',event=>{if(event.code==='Space'||event.code==='Enter'){event.preventDefault();flip(button,false);}});
  });
  window.addEventListener('blur',()=>grid.querySelectorAll('.ticket-front .flip-button').forEach(button=>flip(button,false)));
 }
 const exit=$('exitButton'), overlay=$('tvShutdown');
 if(exit&&overlay) exit.addEventListener('click',()=>{overlay.classList.add('active');document.body.style.overflow='hidden';setTimeout(()=>{document.body.innerHTML='';document.body.style.background='#000';},3600);});
})();