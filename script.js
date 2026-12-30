const app = document.getElementById("app"), nav = document.getElementById("nav");
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const money = n => "$" + (Number.isInteger(n) ? n : n.toFixed(2));

function pic(item){
  return `<img class="pic" src="${esc(item.image)}" alt="${esc(item.name)}"
    onerror="this.outerHTML='<div class=&quot;big&quot;>🏷️</div><small>Picture not found</small>'">`;
}
function menu(){
  onSpace = null; nav.innerHTML = "";
  if (typeof GAME_DATA === "undefined") {
    app.innerHTML = "<p>Couldn't load items.js. Keep it in the same folder as this page, and check for a missing comma or quote.</p>";
    return;
  }
  app.innerHTML = `<h1>Classroom Price Games</h1>
    <div class="row">
    <div class="card"><h2>Price Reveal</h2><p>Flip through every item and uncover its price.</p><button onclick="revealGame()">Play</button></div>
    <div class="card"><h2>Summit Climb</h2><p>Every dollar you miss by moves the climber up.</p><button onclick="climbGame()">Play</button></div>
    <div class="card"><h2>Budget Basket</h2><p>Shop until your total lands in the target range.</p><button onclick="groceryGame()">Play</button></div>
    </div>`;
}
function start(title, html, again){
  onSpace = null;
  nav.innerHTML = `<button onclick="menu()">Menu</button> <button id="again">Restart</button>`;
  $("again").onclick = again;
  app.innerHTML = `<h1>${title}</h1>${html}`;
}
function guessForm(onGuess){
  $("controls").innerHTML = `$ <input id="guess" type="number" min="0" step="any" aria-label="Price guess"> <button id="go">Guess</button>`;
  const submit = () => {
    const v = $("guess").value;
    if (v === "" || Number(v) < 0) return;
    $("guess").value = ""; $("guess").focus(); onGuess(Number(v));
  };
  $("go").onclick = submit;
  $("guess").onkeydown = e => { if (e.key === "Enter") submit(); };
  $("guess").focus();
}
const answers = items => items.map(i => `${esc(i.name)}: ${money(i.price)}`).join("<br>");

let queue = [], last;
// function allItems(){
//   const d = GAME_DATA, seen = new Map();
//   [d.extra, d.clock, d.climb, d.grocery].forEach(g => g && g.items.forEach(i => seen.set(i.name, i)));
//   return [...seen.values()];
// }
function allItems(){
  return GAME_DATA.clock.items;
}
function nextItem(){
  if (!queue.length) {
    queue = [...allItems()];
    for (let i = queue.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1)); [queue[i], queue[j]] = [queue[j], queue[i]];
    }
    if (queue.length > 1 && queue[queue.length-1].name === last) queue.unshift(queue.pop());
  }
  const item = queue.pop(); last = item.name; return item;
}
function revealGame(){
  let item, shown;
  start("Price Reveal", `<div class="card" id="stage"></div><button id="act"></button>
    <p><small>Click the card or button to reveal (Space also works). Click the picture to enlarge it.</small></p>`,
    () => { queue = []; revealGame(); });
  const next = () => {
    item = nextItem(); shown = false;
    $("stage").innerHTML = `<div id="photo" class="crop">${pic(item)}</div>
      <p class="big">${esc(item.name)} <span id="price" class="good" aria-live="polite"></span></p>`;
    $("act").textContent = "Reveal price";
  };
  const step = () => {
    if (shown) return next();
    shown = true; $("photo").classList.add("open");
    $("price").textContent = money(item.price); $("act").textContent = "Next item";
  };
  $("act").onclick = $("stage").onclick = step;
  onSpace = step; next(); $("act").focus();
}
let onSpace;
document.addEventListener("keydown", e => {
  if (e.code === "Space" && onSpace && !e.target.closest("button,input")) { e.preventDefault(); onSpace(); }
});

function climbGame(){
  const {items, limit} = GAME_DATA.climb;
  const deck = shuffle(items);   // new shuffle only on start or Restart
  let round = 0;
  // Point on the slope for a given step; past the limit is the cliff edge.
  const at = s => [40 + 520 * s / limit, 280 - 230 * s / limit];
  let ticks = "";
  for (let s = 0; s <= limit; s += limit / 5) { const [x,y] = at(s); ticks += `<text x="${x}" y="${y+28}" fill="white">${s}</text>`; }

  const playRound = () => {
    const size = Math.min(3, deck.length);   // the last round may be short
    let n = 0, steps = 0;
    round++;
    start(`Summit Climb: Round ${round}`, `<div class="cols"><div class="card">
      <svg viewBox="0 0 620 320" role="img" aria-label="Climber on a mountain">
        <polygon points="40,280 560,50 575,310 40,310" fill="#3d7068"/>
        <polygon points="495,79 560,50 564,108 540,95 522,110" fill="white"/>
        <g text-anchor="middle" font-size="16">${ticks}</g>
        <g id="climber" style="transition:transform 1.5s;transform-origin:0 0">
          <circle cy="-34" r="9" fill="#ffd23f" stroke="#14343b" stroke-width="3"/>
          <path d="M0-25V-10L-8 0M0-10L9-2M-10-20L12-24" fill="none" stroke="#e4572e" stroke-width="5" stroke-linecap="round"/>
        </g>
      </svg>
      <p id="count"></p></div>
      <div><div class="card" id="stage"></div>
      <p class="big" id="msg" aria-live="polite">&nbsp;</p>
      <div id="controls"></div></div></div>`, climbGame);

    const move = fell => {
      const [x,y] = at(Math.min(steps, limit));
      $("climber").style.transform = fell ? "translate(600px,300px) rotate(160deg)" : `translate(${x}px,${y}px)`;
      $("count").textContent = `${steps} of ${limit} steps used`;
    };
    // deck[0] is the current item. It leaves the queue only once it has been guessed.
    const show = () => {
      $("stage").innerHTML = `<h2>Item ${n+1} of ${size}: ${esc(deck[0].name)}</h2><div id="photo" class="crop">${pic(deck[0])}</div>`;
      $("msg").textContent = "";
      guessForm(onGuess);
    };
    const onGuess = g => {
      const item = deck.shift(), off = Math.round(Math.abs(g - item.price));
      n++; steps += off;
      const fell = steps > limit;
      $("photo").classList.add("open");   // uncrop the picture
      move(fell);
      $("msg").className = "big " + (fell ? "bad" : "good");
      $("msg").textContent = `${item.name} is ${money(item.price)}. ${off} step${off === 1 ? "" : "s"}.`
        + (fell ? " Off the mountain!" : n === size ? " You win!" : "");
      const roundOver = fell || n === size;
      if (roundOver && !deck.length) { $("controls").innerHTML = "All items used. Press Restart to reshuffle."; return; }
      $("controls").innerHTML = `<button id="next">${roundOver ? "Next round" : "Next item"}</button>`;
      $("next").onclick = roundOver ? playRound : show;
    };
    move(); show();
  };
  playRound();
}

// Starting or restarting makes a new shuffle. "Next round" deals the next 4 from it.
function groceryGame(){
  const {items: pool, min, max, oneVisitPerItem} = GAME_DATA.grocery;
  let deck = shuffle(pool), round = 0;
  const playRound = () => {
  // Fewer than 4 left: keep those and top up from a fresh shuffle, without repeats.
  if (deck.length < 4) deck = deck.concat(shuffle(pool.filter(i => !deck.includes(i))));
  const items = deck.splice(0, 4);
  round++;
  const bought = items.map(() => 0);
  let cents = 0, over = false;
  const C = n => Math.round(n * 100);
  start(`Budget Basket: Round ${round}`, `<p>Finish between <b>${money(min)}</b> and <b>${money(max)}</b>. Don't go over!</p>
    <p class="big" id="total"></p><p class="big" id="msg" aria-live="polite">&nbsp;</p>
    <div class="row">${items.map((it,i) => `<div class="card"><div class="crop" id="p${i}">${pic(it)}</div><h3>${esc(it.name)}</h3>
      <p id="info${i}">Price hidden</p>
      <input id="q${i}" type="number" min="1" step="1" value="1" aria-label="How many ${esc(it.name)}">
      <p><button id="b${i}">Buy</button></p></div>`).join("")}</div>
    <div id="reveal"></div><p><button id="nextRound">Next round</button></p>`, groceryGame);
  $("nextRound").onclick = playRound;
  const total = () => $("total").textContent = "Total: $" + (cents / 100).toFixed(2);
  total();
  items.forEach((it,i) => $("b"+i).onclick = () => {
    const q = Number($("q"+i).value);
    if (over || !Number.isInteger(q) || q < 1) return;
    $("p"+i).classList.add("open"); bought[i] += q; cents += C(it.price) * q; total();
    $("info"+i).textContent = `${money(it.price)} each, bought ${bought[i]}`;
    if (oneVisitPerItem) $("b"+i).disabled = $("q"+i).disabled = true;
    const all = bought.every(x => x > 0);
    if (cents > C(max)) finish("Over budget. You lose!", false);
    else if (cents >= C(min)) finish("In the range. You win!", true);
    else if (all) finish("Everything is bought, but you're short.", false);
  });
  function finish(text, won){
    over = true;
    $("msg").textContent = text; $("msg").className = "big " + (won ? "good" : "bad");
    items.forEach((_,i) => $("p"+i).classList.add("open"));
    items.forEach((_,i) => $("b"+i).disabled = $("q"+i).disabled = true);
    $("reveal").innerHTML = `<div class="card">${answers(items)}</div>`;
    $("msg").scrollIntoView({block:"center"});
  }
  };
  playRound();
}

// Click any picture for full screen; click again to shrink. A cropped picture stays cropped.
document.addEventListener("click", e => {
  if ($("zoom") && !e.target.closest("#clock")) { e.stopPropagation(); $("zoom").remove(); return; }
  const img = e.target.closest("img.pic");
  if (!img || e.target.closest("#clock")) return;
  e.stopPropagation();
  const box = document.createElement("div"), big = new Image();
  box.id = "zoom"; big.src = img.src; big.alt = img.alt;
  const k = Math.min(innerWidth / img.naturalWidth, innerHeight / img.naturalHeight);
  big.style.width = img.naturalWidth * k + "px";
  big.style.height = img.naturalHeight * k + "px";
  if (img.closest(".crop:not(.open)")) big.style.clipPath = "inset(0% 0% 40% 0%)";
  box.append(big); document.body.append(box);
}, true);


// Floating timer: lives outside the game area, so it keeps running when you switch games.
(() => {
  const box = $("clock");
  let length = 30, remain = 30000, stop = 0, tick = null;
  const draw = () => {
    const ms = tick ? Math.max(0, stop - Date.now()) : remain;
    $("left").textContent = Math.ceil(ms / 1000);
    $("set").textContent = length + "s";
    $("play").textContent = tick ? "Pause" : "Play";
    box.classList.toggle("done", ms === 0);
    if (tick && !ms) { clearInterval(tick); tick = null; remain = 0; draw(); }
  };
  const halt = () => { if (tick) { remain = Math.max(0, stop - Date.now()); clearInterval(tick); tick = null; } };
  const reset = () => { halt(); remain = length * 1000; draw(); };
  $("play").onclick = () => {
    if (tick) halt();
    else { if (!remain) remain = length * 1000; stop = Date.now() + remain; tick = setInterval(draw, 100); }
    draw();
  };
  $("reset").onclick = reset;
  $("less").onclick = () => { length = Math.max(10, length - 10); reset(); };
  $("more").onclick = () => { length += 10; reset(); };
  const place = (x, y) => {
    box.style.left = Math.max(0, Math.min(x, innerWidth - box.offsetWidth)) + "px";
    box.style.top = Math.max(0, Math.min(y, innerHeight - box.offsetHeight)) + "px";
    box.style.right = "auto";
  };
  let grab;
  box.onpointerdown = e => {
    if (e.target.closest("button")) return;
    const r = box.getBoundingClientRect(); grab = [e.clientX - r.left, e.clientY - r.top];
    box.setPointerCapture(e.pointerId);
  };
  box.onpointermove = e => { if (grab) place(e.clientX - grab[0], e.clientY - grab[1]); };
  box.onpointerup = box.onpointercancel = () => grab = null;
  addEventListener("resize", () => { if (box.style.left) place(box.offsetLeft, box.offsetTop); });
})();
menu();

const shuffle = list => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

function createShuffle(len) {
  let shuffArr = []

  for (let i = 0; i < len; i++) {
    const randomIndex = Math.floor(Math.random() * (shuffArr.length + 1));

    // Insert without removing any elements (deleteCount = 0)
    shuffArr.splice(randomIndex, 0, i);
  }

  return shuffArr
}