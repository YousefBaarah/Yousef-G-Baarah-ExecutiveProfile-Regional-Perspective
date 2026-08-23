(function(){
  const btn=document.querySelector('.mobile-menu');
  const nav=document.getElementById('mobile-nav');
  if(!btn||!nav) return;
  const setOpen=(open)=>{btn.setAttribute('aria-expanded',String(open));btn.setAttribute('aria-label',open?'Close navigation':'Open navigation');nav.classList.toggle('open',open);};
  btn.addEventListener('click',()=>setOpen(btn.getAttribute('aria-expanded')!=='true'));
  nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>setOpen(false)));
  document.addEventListener('keydown',e=>{if(e.key==='Escape') setOpen(false);});
})();
