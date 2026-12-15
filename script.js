let state = {royale:0, velvet:0, aura:0};
function slideMore(dir){
  const s = document.getElementById('hSlider');
  const card = s.querySelector('.slide-card');
  const step = card ? card.offsetWidth + 20 : 300;
  s.scrollBy({left: dir * step, behavior: 'smooth'});
}
const classes = ['bag','box','bottle'];
const hints = ['Tap Bag To Open →','Tap Box To Open →','✨ Bottle Revealed!'];

function openNext(id){
  if(state[id] < 2){
    state[id]++;
    const stage = document.getElementById('stage-'+id);
    stage.className = 'stage ' + classes[state[id]];
    document.getElementById('hint-'+id).textContent = hints[state[id]];
  }
}
function resetCard(id){
  state[id] = 0;
  document.getElementById('stage-'+id).className = 'stage bag';
  document.getElementById('hint-'+id).textContent = hints[0];
}
function buyNow(prod){
  const name = document.getElementById('cname').value.trim();
  const phone = document.getElementById('cphone').value.trim();
  if(!name || !phone){
    document.getElementById('order').scrollIntoView({behavior:'smooth'});
    alert('Please enter your name and mobile number before placing your order.');
    return;
  }
  const msg = `Hi VELLARE! I want to order: ${prod} | Name: ${name} | Phone: ${phone}`;
  window.open('https://wa.me/919910443726?text=' + encodeURIComponent(msg), '_blank', 'noopener');
}

(function(){
  const intro = document.getElementById('intro');
  const site = document.getElementById('siteContent');
  document.body.classList.add('intro-active');
  let dismissed = false;
  function enterSite(){
    if(dismissed) return;
    dismissed = true;
    intro.classList.add('is-hidden');
    site.classList.add('site-ready');
    document.body.classList.remove('intro-active');
    window.setTimeout(() => { intro.remove(); }, 1000);
  }
  document.getElementById('enterSite').addEventListener('click', enterSite);
  document.getElementById('skipIntro').addEventListener('click', enterSite);
  // Automatically reveal the homepage after the cinematic opening.
  window.setTimeout(enterSite, 5600);
})();