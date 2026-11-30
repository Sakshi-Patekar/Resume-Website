/* Business Arcade – interactions */

// Floor data from the building brochure / teaser (chargeable area in sq ft).
// Typical floors are 3,195; 5th, 12th and 14th differ.
const FLOORS = [
  { id: 'G',  label: 'Ground', area: null, plan: 'plan-ground.jpg',  cap: 'Ground floor plan',
    desc: 'Entrance foyer, double-height lobby, security cabin, DG set and the ramp to the two parking basements.' },
  { id: '1',  label: '1st',  area: 3195, plan: 'plan-first.jpg',   cap: 'First floor plan (all measurements in metres)' },
  { id: '2',  label: '2nd',  area: 3195, plan: 'plan-typical.jpg', cap: 'Typical floor plan, shown with the 5th floor on the right' },
  { id: '3',  label: '3rd',  area: 3195, plan: 'plan-typical.jpg', cap: 'Typical floor plan, shown with the 5th floor on the right' },
  { id: '4',  label: '4th',  area: 3195, plan: 'plan-typical.jpg', cap: 'Typical floor plan, shown with the 5th floor on the right' },
  { id: '5',  label: '5th',  area: 2237, plan: 'plan-typical.jpg', cap: 'Fifth floor plan is the one on the right (includes a refuge area)',
    desc: 'A smaller floor because part of the plate is a refuge area. Good for a compact team.' },
  { id: '6',  label: '6th',  area: 3195, plan: 'plan-typical.jpg', cap: 'Typical floor plan, shown with the 5th floor on the right' },
  { id: '7',  label: '7th',  area: 3195, plan: 'plan-typical.jpg', cap: 'Typical floor plan, shown with the 5th floor on the right' },
  { id: '8',  label: '8th',  area: 3195, plan: 'plan-typical.jpg', cap: 'Typical floor plan, shown with the 5th floor on the right' },
  { id: '9',  label: '9th',  area: 3195, plan: 'plan-typical.jpg', cap: 'Typical floor plan, shown with the 5th floor on the right' },
  { id: '10', label: '10th', area: 3195, plan: 'plan-typical.jpg', cap: 'Typical floor plan, shown with the 5th floor on the right' },
  { id: '11', label: '11th', area: 3195, plan: 'plan-typical.jpg', cap: 'Typical floor plan, shown with the 5th floor on the right' },
  { id: '12', label: '12th', area: 2842, plan: 'plan-upper.jpg',   cap: 'Twelfth floor plan is the one on the left',
    desc: 'A slightly smaller upper floor with a refuge area beside the office space.' },
  { id: '13', label: '13th', area: 3195, plan: 'plan-typical.jpg', cap: 'Typical floor plan, shown with the 5th floor on the right' },
  { id: '14', label: '14th', area: 2195, plan: 'plan-upper.jpg',   cap: 'Fourteenth floor plan is the one on the right (includes terrace)',
    desc: 'The top floor, with an open terrace. The smallest floor in the building.' }
];

const ordinal = f => f.id === 'G' ? 'Ground floor' : f.label + ' floor';
const fmt = n => n.toLocaleString('en-IN');

function fits(area) {
  // Rough guide only: ~80–100 sq ft per seat in a typical office layout.
  const lo = Math.floor(area / 100 / 5) * 5, hi = Math.round(area / 80 / 5) * 5;
  return [`Roughly ${lo}–${hi} workstations`, area >= 3000 ? 'Full-floor headquarters' : 'Compact team or branch office', 'Bare shell, ready for fit-out'];
}

const stack = document.getElementById('stack');
const select = document.getElementById('floorSelect');

FLOORS.forEach((f, i) => { // desktop: top floor first (ground at bottom); mobile: ground first
  const b = document.createElement('button');
  b.type = 'button';
  b.setAttribute('role', 'option');
  b.dataset.id = f.id;
  b.style.setProperty('--od', FLOORS.length - i);
  b.style.setProperty('--oa', i);
  b.className = f.id === 'G' ? 'base' : '';
  b.innerHTML = `${f.id === 'G' ? 'Ground' : f.label}<span>${f.area ? fmt(f.area) + ' sq ft' : 'Lobby'}</span>`;
  b.addEventListener('click', () => showFloor(f.id));
  stack.appendChild(b);
  if (f.area) {
    const o = document.createElement('option');
    o.value = f.label + ' floor'; o.textContent = f.label + ' floor';
    select.insertBefore(o, select.options[1] && select.options[1].value ? select.options[1] : null);
  }
});
// keep select in floor order 1..14
[...select.options].slice(1).sort((a, b) => parseInt(a.value) - parseInt(b.value)).forEach(o => select.appendChild(o));

function showFloor(id) {
  const f = FLOORS.find(x => x.id === id);
  stack.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.id === id));
  document.getElementById('fTitle').textContent = ordinal(f);
  document.getElementById('fArea').textContent = f.area ? fmt(f.area) + ' sq ft' : 'Common areas';
  document.getElementById('fDesc').textContent = f.desc ||
    'A typical office floor: one open plate with lift lobby, furnished toilets and a dedicated store room. Floor plates average about 3,020 sq ft across the building.';
  const fit = document.getElementById('fFit');
  fit.innerHTML = '';
  (f.area ? fits(f.area) : ['Not leasable space', 'Parking in two basements']).forEach(t => {
    const s = document.createElement('span'); s.className = 'chip'; s.textContent = t; fit.appendChild(s);
  });
  const img = document.getElementById('fPlan');
  img.loading = 'eager'; img.src = 'images/' + f.plan; img.alt = f.cap;
  document.getElementById('fCap').textContent = f.cap;
  document.getElementById('fEnquire').onclick = () => { if (f.area) select.value = f.label + ' floor'; };
}
showFloor('8');

// Mobile menu
const menuBtn = document.getElementById('menuBtn'), nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', false);
}));

// Gallery lightbox
const lb = document.getElementById('lightbox'), lbImg = lb.querySelector('img'), lbCap = lb.querySelector('figcaption');
document.querySelectorAll('.g-item').forEach(b => b.addEventListener('click', () => {
  lbImg.src = b.dataset.full; lbImg.alt = b.dataset.cap; lbCap.textContent = b.dataset.cap; lb.hidden = false;
  lb.querySelector('.lb-close').focus();
}));
const closeLb = () => { lb.hidden = true; };
lb.addEventListener('click', e => { if (e.target === lb || e.target.classList.contains('lb-close')) closeLb(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

// Enquiry form: validates, then opens the visitor's email app with the details filled in.
// (GitHub Pages is static hosting, so there is no server to receive a form post.)
const OWNER_EMAIL = 'info@ilfsindia.com'; // change to the building's enquiry address if different
const form = document.getElementById('enquiry'), note = document.getElementById('formNote');
form.addEventListener('submit', e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  let ok = true;
  form.querySelectorAll('[required]').forEach(i => i.classList.remove('invalid'));
  ['name', 'email', 'phone'].forEach(k => {
    const el = form.elements[k];
    const bad = !d[k].trim() || (k === 'email' && !/^\S+@\S+\.\S+$/.test(d[k])) || (k === 'phone' && d[k].replace(/\D/g, '').length < 8);
    if (bad) { el.classList.add('invalid'); ok = false; }
  });
  if (!ok) { note.className = 'form-note err'; note.textContent = 'Please enter a valid name, email and phone number.'; return; }
  const body = [`Name: ${d.name}`, `Company: ${d.company || '-'}`, `Email: ${d.email}`, `Phone: ${d.phone}`,
    `Space needed: ${d.size || '-'}`, `Preferred floor: ${d.floor || 'Any'}`, '', d.message || ''].join('\n');
  window.location.href = `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent('Business Arcade enquiry from ' + d.name)}&body=${encodeURIComponent(body)}`;
  note.className = 'form-note ok';
  note.textContent = 'Thanks! Your email app should open with the enquiry ready to send.';
});

// Scroll reveal
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } }), { threshold: .12 });
  document.querySelectorAll('.card, .frame, .spec, .floor-panel, .g-item').forEach(el => { el.classList.add('reveal'); io.observe(el); });
}
