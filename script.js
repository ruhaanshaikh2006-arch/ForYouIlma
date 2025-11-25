
// Interactive JS for Ilmaa site
document.addEventListener('DOMContentLoaded', ()=>{
  // Lightbox for gallery images
  const lightbox = document.createElement('div');
  lightbox.id = 'lightbox';
  document.body.appendChild(lightbox);
  lightbox.addEventListener('click', e=> {
    if(e.target !== e.currentTarget) return;
    lightbox.classList.remove('active');
  });

  document.querySelectorAll('.gallery img').forEach(img => {
    img.addEventListener('click', () => {
      const imgClone = document.createElement('img');
      imgClone.src = img.src;
      while (lightbox.firstChild) lightbox.removeChild(lightbox.firstChild);
      lightbox.appendChild(imgClone);
      lightbox.classList.add('active');
    });
  });

  // Typing effect for the header subtitle
  const subtitle = document.querySelector('.subtitle');
  const fullText = subtitle.dataset.text;
  let idx = 0;
  subtitle.textContent = '';
  function type(){
    if(idx <= fullText.length){
      subtitle.textContent = fullText.slice(0, idx);
      idx++;
      setTimeout(type, 40);
    }
  }
  type();

  // Confetti (simple particle hearts) when proposal clicked
  const proposal = document.querySelector('.proposal.big');
  proposal.addEventListener('click', ()=>{
    for(let i=0;i<30;i++) createHeart();
  });

  function createHeart(){
    const heart = document.createElement('div');
    heart.className = 'heart';
    heart.textContent = '❤';
    document.body.appendChild(heart);
    const size = Math.random()*18 + 12;
    heart.style.fontSize = size+'px';
    heart.style.left = Math.random()*100 + '%';
    heart.style.top = '20%';
    heart.style.opacity = '1';
    const duration = Math.random()*2000 + 2000;
    heart.animate([
      { transform: `translateY(0) scale(1) rotate(0deg)`, opacity:1 },
      { transform: `translateY(-400px) scale(1.3) rotate(${Math.random()*180-90}deg)`, opacity:0 }
    ], { duration: duration, easing: 'cubic-bezier(.2,.8,.2,1)' });
    setTimeout(()=> heart.remove(), duration+50);
  }

  // Small hearts on body click for fun
  document.body.addEventListener('click', (e)=>{
    if(e.target.closest('a') || e.target.closest('button')) return;
    const h = document.createElement('div');
    h.className='mini-heart';
    h.textContent='❤';
    h.style.left = (e.pageX - 8) + 'px';
    h.style.top = (e.pageY - 8) + 'px';
    document.body.appendChild(h);
    h.animate([{transform:'scale(1)', opacity:1}, {transform:'scale(1.8)', opacity:0}], {duration:800}).onfinish = ()=> h.remove();
  });

  // Smooth scroll for anchors
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', e=>{
      e.preventDefault();
      document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    });
  });

  // Simple slideshow autoplay for gallery
  const imgs = Array.from(document.querySelectorAll('.gallery img'));
  let current = 0;
  if(imgs.length){
    setInterval(()=>{
      imgs.forEach((im,i)=> im.parentElement.style.opacity = i===current? '1' : '0.35');
      current = (current+1) % imgs.length;
    }, 3500);
  }
});


// Floating petals and welcome modal with popping heart
(function(){
  // create N petals periodically
  function spawnPetal(){
    const petal = document.createElement('div');
    petal.className = 'petal';
    // choose emoji flower or petal
    const choices = ['🌸','🌺','🌷','❀','💮'];
    petal.textContent = choices[Math.floor(Math.random()*choices.length)];
    // randomize start horizontal position
    petal.style.left = (Math.random()*100) + 'vw';
    // random size
    const size = Math.random()*18 + 12;
    petal.style.fontSize = size + 'px';
    // random duration
    const dur = Math.random()*8000 + 6000;
    petal.style.animation = `fall ${dur}ms linear`;
    // small horizontal sway via transform origin
    const sway = Math.random()*60 - 30;
    petal.style.transform = `translateX(${sway}px)`;
    document.body.appendChild(petal);
    // remove after animation
    setTimeout(()=> petal.remove(), dur + 300);
  }

  // spawn petals continuously but not too many
  function startPetals(rate=900){
    // rate in ms between spawns
    const id = setInterval(()=> spawnPetal(), rate);
    return id;
  }

  // welcome modal (only show once per session)
  if(!sessionStorage.getItem('ilmaa_welcomed')){
    const modal = document.createElement('div');
    modal.id = 'welcome-modal';
    modal.innerHTML = `
      <div id="welcome-card" role="dialog" aria-modal="true">
        <h2>Welcome, Ilmaa ❤️</h2>
        <div id="pop-heart">❤</div>
        <p>You are loved beyond words. Click Enter to come in — little hearts and petals await.</p>
        <button id="enter-btn">Enter</button>
      </div>
    `;
    document.body.appendChild(modal);
    // handle heart pops every 500ms for 2.5 seconds
    const heartEl = document.getElementById('pop-heart');
    let count=0;
    const heartInterval = setInterval(()=>{
      heartEl.style.animation = 'pop .45s ease';
      setTimeout(()=> heartEl.style.animation = '', 460);
      count++;
      if(count>5) clearInterval(heartInterval);
    }, 480);

    document.getElementById('enter-btn').addEventListener('click', ()=>{
      sessionStorage.setItem('ilmaa_welcomed','1');
      // pop some hearts and start petals
      for(let i=0;i<20;i++){ createQuickHeart(); }
      startPetals(420);
      // fade modal out
      modal.style.transition = 'opacity .45s ease';
      modal.style.opacity = '0';
      setTimeout(()=> modal.remove(), 500);
    });
  } else {
    // if already welcomed in session, start petals immediately
    startPetals(600);
  }

  // helper to create quick hearts rising from modal center
  function createQuickHeart(){
    const h = document.createElement('div');
    h.className = 'heart';
    h.textContent = '❤';
    document.body.appendChild(h);
    h.style.left = (50 + (Math.random()*20-10)) + 'vw';
    h.style.top = (50 + (Math.random()*10-30)) + 'vh';
    const duration = Math.random()*1200 + 1200;
    h.animate([
      { transform: 'translateY(0) scale(1)', opacity:1 },
      { transform: `translateY(-220px) scale(1.3)`, opacity:0 }
    ], { duration: duration, easing:'cubic-bezier(.2,.9,.2,1)' });
    setTimeout(()=> h.remove(), duration+40);
  }
})();
