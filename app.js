// Small script to populate generation cards, handle celebration, and provide a client-side alumni form
const generations = [
  {title: 'Founders', years: 'Est. 1925', desc: 'The visionaries who started our institution.'},
  {title: 'Golden Era', years: '1950s - 1970s', desc: 'Expansion, traditions, and proud alumni.'},
  {title: 'Modern Growth', years: '1990s - 2010s', desc: 'New programs and a growing community.'},
  {title: 'Recent Graduates', years: '2015 - 2024', desc: 'Leaders, innovators, and changemakers.'},
  {title: 'Current Students', years: '2025', desc: 'Bright minds shaping the future.'}
];

function populateCards(){
  const container = document.getElementById('generationCards');
  if(!container) return;
  container.innerHTML = '';
  generations.forEach(g => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = `
      <div>
        <h4>${g.title}</h4>
        <p>${g.desc}</p>
      </div>
      <div class="since">${g.years}</div>
    `;
    container.appendChild(card);
  });
}

function setYear(){
  const el = document.getElementById('year');
  if(el) el.textContent = new Date().getFullYear();
}

// Simple celebration: create colorful particles that fall and fade
function celebrate(){
  const colors = ['#b27a3a','#2b6cb0','#e04b4b','#6abf6a','#a26ccf'];
  const count = 30;
  for(let i=0;i<count;i++){
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.background = colors[Math.floor(Math.random()*colors.length)];
    p.style.left = (10 + Math.random()*80) + '%';
    p.style.top = (0 + Math.random()*20) + '%';
    p.style.transform = `translateY(0) scale(${0.8 + Math.random()*0.6})`;
    document.body.appendChild(p);
    // animate with JS for cross-browser simplicity
    const duration = 1500 + Math.random()*1200;
    const endX = (Math.random()-0.5) * 200; // horizontal drift
    const endY = window.innerHeight + 100;
    p.animate([
      {transform: p.style.transform, opacity:1},
      {transform: `translate(${endX}px, ${endY}px) rotate(${Math.random()*720}deg)`, opacity:0}
    ],{duration, easing:'cubic-bezier(.2,.7,.2,1)'});
    // remove after animation
    setTimeout(()=> p.remove(), duration+50);
  }
}

/* Alumni form: client-side only
   - validates required fields
   - enforces numeric batch year
   - enforces message max 150 chars
   - optional photo preview (max 2MB)
   - saves submissions to localStorage and displays them
*/
const STORAGE_KEY = 'epjhs_alumni_submissions_v1';

function readSubmissions(){
  try{
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }catch(e){
    return [];
  }
}

function saveSubmission(sub){
  const arr = readSubmissions();
  arr.unshift(sub); // newest first
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr.slice(0,50)));
}

function renderSubmissions(){
  const list = document.getElementById('submissionList');
  if(!list) return;
  const arr = readSubmissions();
  list.innerHTML = '';
  if(arr.length === 0){
    list.innerHTML = `<p class="small">No tributes yet — be the first to share.</p>`;
    return;
  }
  arr.forEach(s => {
    const card = document.createElement('article');
    card.className = 'submission-card';
    let thumbHtml = '';
    if(s.photo){
      const filename = safeFilename(s.name) + '_photo.jpg';
      thumbHtml = `
        <div class="thumb">
          <a href="${s.photo}" download="${filename}"><img src="${s.photo}" alt="Photo of ${escapeHtml(s.name)}"></a>
          <a class="download-small" href="${s.photo}" download="${filename}">Download</a>
        </div>
      `;
    }
    card.innerHTML = `
      ${thumbHtml}
      <div class="meta">
        <h5>${escapeHtml(s.name)}</h5>
        <p>${escapeHtml(s.message)}</p>
        <div class="year">Batch: ${escapeHtml(String(s.year))}</div>
      </div>
    `;
    list.appendChild(card);
  });
  // Also update gallery
  renderGallery();
}

function renderGallery(){
  const gallery = document.getElementById('photoGallery');
  if(!gallery) return;
  const arr = readSubmissions();
  gallery.innerHTML = '';
  const photos = arr.filter(s => s.photo).map(s => ({photo: s.photo, name: s.name}));
  if(photos.length === 0){
    gallery.innerHTML = `<p class="small">No photos submitted yet.</p>`;
    return;
  }
  photos.forEach(p => {
    const card = document.createElement('div');
    card.className = 'photo-card';
    const filename = safeFilename(p.name) + '_photo.jpg';
    card.innerHTML = `
      <img src="${p.photo}" alt="Photo submitted by ${escapeHtml(p.name)}">
      <a class="download-btn" href="${p.photo}" download="${filename}">Download</a>
    `;
    gallery.appendChild(card);
  });
}

function escapeHtml(str){
  return (str||'').toString().replace(/[&"'<>]/g, function(m){ return {'&':'&amp;','"':'&quot;','\'':'&#39;','<':'&lt;','>':'&gt;'}[m]; });
}

function safeFilename(name){
  if(!name) return 'photo';
  return name.toString().trim().toLowerCase().replace(/[^a-z0-9]+/g,'_').replace(/^_+|_+$/g,'') || 'photo';
}

function handleForm(){
  const form = document.getElementById('alumniForm');
  if(!form) return;
  const fullName = document.getElementById('fullName');
  const batchYear = document.getElementById('batchYear');
  const message = document.getElementById('message');
  const photo = document.getElementById('photo');
  const charsLeft = document.getElementById('charsLeft');
  const photoPreview = document.getElementById('photoPreview');
  const formMessage = document.getElementById('formMessage');
  const photoBtn = document.getElementById('photoBtn');

  function updateChars(){
    let val = (message.value || '');
    if(val.length > 150){
      message.value = val.slice(0,150);
      val = message.value;
    }
    const left = 150 - val.length;
    if(charsLeft) charsLeft.textContent = left;
  }

  message.addEventListener('input', updateChars);

  // Sanitize batch year input as the user types: allow only digits and limit to 4 chars
  batchYear.addEventListener('input', ()=>{
    if(!batchYear) return;
    let v = (batchYear.value || '').toString();
    v = v.replace(/[^0-9]/g, '');
    if(v.length > 4) v = v.slice(0,4);
    if(batchYear.value !== v) batchYear.value = v;
  });

  // initialize character counter on load
  updateChars();

  photo.addEventListener('change', ()=>{
    photoPreview.innerHTML = '';
    const file = photo.files && photo.files[0];
    if(!file) return;
    if(file.size > 2 * 1024 * 1024){
      formMessage.textContent = 'Photo too large (max 2MB).';
      photo.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = function(e){
      const img = document.createElement('img');
      img.src = e.target.result;
      img.alt = 'Preview';
      photoPreview.appendChild(img);
    };
    reader.readAsDataURL(file);
  });

  // Button to trigger file picker — uses showPicker() when available for a fuller device file picker
  if(photoBtn){
    photoBtn.addEventListener('click', ()=>{
      try{
        if(typeof photo.showPicker === 'function'){
          photo.showPicker();
        } else {
          photo.click();
        }
      }catch(e){
        // fallback
        photo.click();
      }
    });
  }

  form.addEventListener('reset', ()=>{
    formMessage.textContent = '';
    photoPreview.innerHTML = '';
    updateChars();
  });

  form.addEventListener('submit', (ev)=>{
    ev.preventDefault();
    formMessage.textContent = '';
    // Basic validation
    const nameVal = (fullName.value || '').trim();
    const yearVal = (batchYear.value || '').trim();
    const msgVal = (message.value || '').trim();
    if(!nameVal){ formMessage.textContent = 'Please enter your full name.'; fullName.focus(); return; }
    if(!yearVal || isNaN(Number(yearVal))){ formMessage.textContent = 'Please enter a numeric batch year.'; batchYear.focus(); return; }
    const y = Number(yearVal);
    if(y < 1900 || y > 2099){ formMessage.textContent = 'Please enter a reasonable year (1900-2099).'; batchYear.focus(); return; }
    if(!msgVal){ formMessage.textContent = 'Please enter a short message.'; message.focus(); return; }
    if(msgVal.length > 150){ formMessage.textContent = 'Message exceeds 150 characters.'; message.focus(); return; }

    // Prepare submission (only requested fields: name, batch year, message, photo)
    const submission = { name: nameVal, year: y, message: msgVal, photo: null };
    const file = photo.files && photo.files[0];
    if(file){
      const reader = new FileReader();
      reader.onload = function(e){
        submission.photo = e.target.result;
        saveSubmission(submission);
        renderSubmissions();
        formMessage.textContent = 'Thank you — your tribute has been saved locally.';
        form.reset();
        photoPreview.innerHTML = '';
        updateChars();
      };
      reader.readAsDataURL(file);
    }else{
      saveSubmission(submission);
      renderSubmissions();
      formMessage.textContent = 'Thank you — your tribute has been saved locally.';
      form.reset();
      updateChars();
    }
  });
}

// Wire up
document.addEventListener('DOMContentLoaded', ()=>{
  populateCards();
  setYear();
  document.getElementById('celebrateBtn').addEventListener('click', celebrate);
  renderSubmissions();
  handleForm();
});
