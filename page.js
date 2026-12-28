(() => {
  // Videolar görünürken yüklenir ve oynar; veri tasarrufu ya da az hareket isteyene yalnız kare gösterilir.
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches || (navigator.connection && navigator.connection.saveData);
  const eye = new IntersectionObserver(list => list.forEach(({ target, isIntersecting }) => {
    if (!isIntersecting) return target.pause();
    if (!target.src) target.src = target.dataset.src;
    target.play().catch(() => {});
  }));
  document.querySelectorAll('video').forEach(v => { if (still) { v.controls = true; v.src = v.dataset.src; } else eye.observe(v); });

  // Tesis oyundaki gibi 20, 40, 60 ve 80. bölümde büyür.
  const range = document.getElementById('bolum'), count = document.getElementById('sayi'), valley = document.querySelector('#vadi img');
  range.addEventListener('pointerdown', () => { for (let i = 2; i < 6; i++) new Image().src = `media/site_1_${i}.webp`; }, { once: true });
  range.addEventListener('input', () => {
    count.value = range.value;
    const next = `media/site_1_${Math.min(5, 1 + Math.floor(range.value / 20))}.webp`;
    if (!valley.src.endsWith(next)) valley.src = next;
  });
})();
