// Fotos groß ansehen: Klick, Pfeiltasten oder Wischen
const lb = document.getElementById('lb'), bild = lb.querySelector('img'), text = lb.querySelector('p');
let reihe = [], pos = 0, x0 = null;
function zeige(i) {
  pos = (i + reihe.length) % reihe.length;
  bild.src = reihe[pos].getAttribute('src');
  bild.alt = text.textContent = reihe[pos].alt;
}
document.querySelectorAll('.shot').forEach(b => b.addEventListener('click', () => {
  reihe = [...b.parentElement.querySelectorAll('img')];
  zeige(reihe.indexOf(b.firstElementChild));
  lb.showModal();
}));
lb.querySelector('.zu').onclick = () => lb.close();
lb.querySelector('.vor').onclick = () => zeige(pos - 1);
lb.querySelector('.nach').onclick = () => zeige(pos + 1);
lb.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') zeige(pos - 1);
  if (e.key === 'ArrowRight') zeige(pos + 1);
});
lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
lb.addEventListener('touchend', e => {
  const d = e.changedTouches[0].clientX - x0;
  if (Math.abs(d) > 50) zeige(pos + (d < 0 ? 1 : -1));
});
