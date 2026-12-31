const $ = (id) => document.getElementById(id),
  quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fin = new Date(2027, 0, 1);
let fiesta = false;
$("abrir").onclick = () => {
  $("carta").hidden = false;
  $("carta").style.display = "grid";
  $("abrir").hidden = true;
  $("carta").scrollIntoView({ behavior: quieto ? "auto" : "smooth" });
};
const hoy = new Date(),
  d = Math.round(
    (Date.UTC(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()) -
      Date.UTC(2024, 10, 15)) /
      864e5,
  );
$("dias").textContent = d;
function tic() {
  const r = fin - new Date();
  if (r <= 0) {
    fiesta = true;
    $("t").textContent = "¡Feliz 2027!";
    $("reloj").textContent = "🎆 ♥ 🎆";
    $("m").textContent = "Ya es año nuevo y sigo eligiéndote.";
    return;
  }
  const s = Math.ceil(r / 1000),
    h = Math.floor(s / 3600),
    p = (n) => String(n).padStart(2, "0");
  $("reloj").textContent =
    p(h) + ":" + p(Math.floor(s / 60) % 60) + ":" + p(s % 60);
  setTimeout(tic, 500);
}
tic();
if (!quieto) {
  const c = $("c"),
    x = c.getContext("2d");
  let P = [];
  const R = () => {
    c.width = innerWidth;
    c.height = innerHeight;
  };
  R();
  onresize = R;
  const F = Array.from({ length: 45 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: Math.random() * 2 + 0.6,
    v: Math.random() * 0.0007 + 0.0002,
  }));
  (function a() {
    x.clearRect(0, 0, c.width, c.height);
    x.fillStyle = "#ffffff88";
    for (const f of F) {
      f.y = (f.y + f.v) % 1;
      x.beginPath();
      x.arc(f.x * c.width, f.y * c.height, f.r, 0, 7);
      x.fill();
    }
    if (fiesta && Math.random() < 0.03) {
      const X = Math.random() * c.width,
        Y = Math.random() * c.height * 0.6,
        col = ["#ff7fa8", "#e2bd45", "#3fd6d6"][(Math.random() * 3) | 0];
      for (let i = 0; i < 40; i++) {
        const g = (i / 40) * 6.283,
          v = 1 + Math.random() * 2;
        P.push({
          x: X,
          y: Y,
          a: Math.cos(g) * v,
          b: Math.sin(g) * v,
          l: 60,
          col,
        });
      }
    }
    P = P.filter((q) => q.l-- > 0);
    for (const q of P) {
      q.x += q.a;
      q.y += q.b;
      q.b += 0.03;
      x.globalAlpha = q.l / 60;
      x.fillStyle = q.col;
      x.fillRect(q.x, q.y, 3, 3);
    }
    x.globalAlpha = 1;
    requestAnimationFrame(a);
  })();
}
