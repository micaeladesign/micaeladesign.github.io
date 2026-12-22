/* The 33rd Sticker
   Every person here is invented. The countries are the 29 teams already qualified
   in December 2026 plus the 3 play-off places. */

document.documentElement.classList.add("js");

const AMBER = "#FFB74A", PLUM = "#5C2C4F", SKY = "#C8EEF5", GREEN = "#0E5B3E", INK = "#1D1D1D", PAPER = "#E9E5E0", CORAL = "#E2583E";

// Hair: tail, bun, bob, braid, curls, short, long, hijab. Order: country, name, job, hair, hair colour, skin, jacket, background
const WOMEN = [
  ["Spain", "Marta", "Kit manager", "tail", "#3A231A", "#D9A07C", INK, AMBER],
  ["Brazil", "Joana", "Fitness coach", "curls", "#20150F", "#8A5638", GREEN, SKY],
  ["Japan", "Emi", "Analyst", "bob", "#17130F", "#E3B593", PLUM, PAPER],
  ["Argentina", "Lucía", "Physio", "bun", "#4A2C1B", "#D7A17F", PAPER, PLUM],
  ["Morocco", "Salma", "Team doctor", "hijab", "#F7F6F5", "#C08A64", GREEN, CORAL],
  ["Norway", "Ingrid", "Head coach", "short", "#D9B36C", "#EBC1A4", INK, SKY],
  ["Cameroon", "Grace", "Captain", "braid", "#1A1210", "#5E3A28", AMBER, GREEN],
  ["Germany", "Anke", "Goalkeeper coach", "bob", "#A9713B", "#E8BC9E", PAPER, INK],
  ["Colombia", "Paula", "Nutritionist", "long", "#2A1913", "#B97F5B", CORAL, AMBER],
  ["Australia", "Kirra", "Midfielder", "tail", "#C08B4A", "#E0AE8A", GREEN, PAPER],
  ["France", "Awa", "Press officer", "curls", "#1B1310", "#6E442F", PLUM, SKY],
  ["China", "Lin", "Interpreter", "bun", "#16120F", "#E2B695", CORAL, PAPER],
  ["Denmark", "Freja", "Psychologist", "long", "#CFA867", "#ECC5A9", INK, AMBER],
  ["Jamaica", "Tanya", "Assistant coach", "braid", "#17100D", "#5A3725", GREEN, AMBER],
  ["Mexico", "Ximena", "Defender", "tail", "#21140F", "#B77E5B", PAPER, GREEN],
  ["Canada", "Claire", "Team manager", "short", "#6B4327", "#E6B898", PLUM, PAPER],
  ["England", "Beth", "Physio", "tail", "#B5532A", "#EEC8AE", PAPER, CORAL],
  ["South Korea", "Jiwoo", "Data scientist", "bob", "#14110F", "#E5B998", INK, SKY],
  ["Algeria", "Yasmine", "Goalkeeper", "curls", "#2C1A12", "#C48E69", AMBER, PLUM],
  ["Italy", "Chiara", "Chef", "bun", "#33201A", "#DDA985", PAPER, SKY],
  ["Sweden", "Elsa", "Head of medical", "short", "#E0C083", "#EDC6AB", CORAL, INK],
  ["Netherlands", "Noor", "Scout", "hijab", PLUM, "#CB9671", INK, AMBER],
  ["New Zealand", "Aroha", "Fitness coach", "long", "#1D1411", "#A86F4E", INK, PAPER],
  ["Ireland", "Niamh", "Set-piece coach", "braid", "#A3482A", "#F0CDB6", GREEN, SKY],
  ["Malawi", "Chisomo", "Forward", "short", "#130E0C", "#54331F", CORAL, SKY],
  ["Iceland", "Sóley", "Kit manager", "braid", "#D8B878", "#EFCBB2", PLUM, AMBER],
  ["Philippines", "Tala", "Physio", "tail", "#1A1310", "#C48F69", PAPER, GREEN],
  ["United States", "Dana", "Video analyst", "curls", "#5B3722", "#D49C77", INK, CORAL],
  ["North Korea", "Sun", "Assistant coach", "bob", "#15110F", "#E2B593", CORAL, PAPER],
  ["Play-off A", "To be voted", "", "bun", "#2A1B14", "#C99470", PLUM, SKY],
  ["Play-off B", "To be voted", "", "curls", "#1A1210", "#7A4B33", GREEN, AMBER],
  ["Play-off C", "To be voted", "", "long", "#1C1310", "#5F3B28", PAPER, PLUM],
];

const HAIR = {
  bob: c => `<path d="M92 142C88 82 118 58 150 58s62 24 58 84l6 74c-14 10-34 14-64 14s-50-4-64-14Z" fill="${c}"/>`,
  tail: c => `<ellipse cx="150" cy="128" rx="54" ry="66" fill="${c}"/><path d="M134 104c-10 50-10 104 6 158 4 12 16 12 20 0 16-54 16-108 6-158Z" fill="${c}"/><rect x="133" y="100" width="34" height="11" rx="5" fill="#fff" opacity=".85"/>`,
  bun: c => `<ellipse cx="150" cy="132" rx="54" ry="64" fill="${c}"/><circle cx="150" cy="66" r="29" fill="${c}"/><path d="M126 84q24 13 48 0" stroke="#fff" stroke-width="5" fill="none" opacity=".7"/>`,
  braid: c => `<ellipse cx="150" cy="128" rx="54" ry="66" fill="${c}"/>${[0, 1, 2, 3, 4].map(i => `<path d="M150 ${178 + i * 24}l${18 - i * 2}-14v16l-${18 - i * 2} 16-${18 - i * 2}-16v-16Z" fill="${c}"/>`).join("")}<circle cx="150" cy="298" r="7" fill="${c}"/>`,
  curls: c => [[150, 84, 42], [108, 108, 34], [192, 108, 34], [96, 150, 32], [204, 150, 32], [112, 190, 30], [188, 190, 30], [150, 146, 58], [150, 200, 30]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`).join(""),
  short: c => `<path d="M97 140C92 84 120 60 150 60s58 24 53 80c-2 24-12 42-24 52-18 8-40 8-58 0-12-10-22-28-24-52Z" fill="${c}"/>`,
  long: c => `<path d="M94 138C90 82 118 58 150 58s60 24 56 80c2 50 10 90 14 128-22 10-46 13-70 13s-48-3-70-13c4-38 12-78 14-128Z" fill="${c}"/>`,
  hijab: c => `<path d="M90 140C88 80 118 54 150 54s62 26 60 86c0 40 12 72 34 100-28 22-60 30-94 30s-66-8-94-30c22-28 34-60 34-100Z" fill="${c}"/><path d="M104 214q46 28 92 0" stroke="#0002" stroke-width="4" fill="none"/>`,
};

// Soft lines over the hair, to give it volume
const lines = (d, w = 3) => `<path d="${d}" fill="none" stroke="#000" stroke-opacity=".2" stroke-width="${w}" stroke-linecap="round"/>`;
const STRANDS = {
  tail: lines("M103 112q14 22 36 14M197 112q-14 22-36 14M99 140q20 14 40-6M201 140q-20 14-40-6M112 86q10 24 28 30M188 86q-10 24-28 30M150 64v36") + lines("M143 140q-6 50 4 110M157 140q6 50-4 110"),
  bun: lines("M106 170q8-60 34-84M194 170q-8-60-34-84M128 186q-4-60 14-96M172 186q4-60-14-96") + lines("M132 58q18-16 36 4M134 74q16 10 34-4"),
  bob: lines("M150 62v44M118 90q-12 60-14 118M182 90q12 60 14 118M136 84q-8 70-6 138M164 84q8 70 6 138"),
  long: lines("M150 62v44M116 90q-10 80-18 160M184 90q10 80 18 160M134 84q-8 90-10 188M166 84q8 90 10 188"),
  braid: lines("M108 170q8-60 36-92M192 170q-8-60-36-92M128 184q0-60 18-100M172 184q0-60-18-100"),
  short: lines("M150 66q-34 22-40 74M150 66q34 22 40 74M150 66q-14 40-16 112M150 66q14 40 16 112"),
};

const light = c => [PAPER, AMBER, SKY].includes(c);

// A woman seen from behind, with her name and sticker number on her back
function portrait(i) {
  const [, name, , hair, hc, skin, top, bg] = WOMEN[i];
  const t = light(top) ? INK : "#fff";
  const label = name === "To be voted" ? "?" : name.toUpperCase();
  return `<svg viewBox="0 0 300 400" aria-hidden="true"><rect width="300" height="400" fill="${bg}"/>
    <path d="M128 176h44v72h-44Z" fill="${skin}"/><ellipse cx="97" cy="146" rx="8" ry="13" fill="${skin}"/><ellipse cx="203" cy="146" rx="8" ry="13" fill="${skin}"/>
    <path d="M10 400c0-92 34-126 86-142l30-14q24 10 48 0l30 14c52 16 86 50 86 142Z" fill="${top}"/>
    <path d="M122 245q28 14 56 0" stroke="${t}" stroke-width="5" fill="none" opacity=".5"/>
    ${HAIR[hair](hc)}${STRANDS[hair] || ""}
    <text x="150" y="322" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="700" font-size="29" letter-spacing="2" fill="${t}">${label}</text>
    <text x="150" y="384" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="700" font-size="70" fill="${t}">${i + 1}</text></svg>`;
}

const blankArt = `<svg viewBox="0 0 300 400" aria-hidden="true"><rect width="300" height="400" fill="#fff"/><g fill="none" stroke="${INK}" stroke-width="3" stroke-dasharray="9 8"><path d="M10 400c0-92 34-126 86-142l32-14v-52M290 400c0-92-34-126-86-142l-32-14v-52"/><ellipse cx="150" cy="130" rx="54" ry="66"/></g><text x="150" y="384" text-anchor="middle" font-family="Barlow Condensed, Arial Narrow, sans-serif" font-weight="700" font-size="70" fill="${INK}">33</text></svg>`;

const sticker = i => `<div class="sticker">${portrait(i)}<div class="cap"><div>${WOMEN[i][2]}<span>${WOMEN[i][0]}</span></div></div></div>`;
const blankSticker = `<div class="sticker">${blankArt}<div class="cap"><div>Your job here<span>Your country</span></div></div></div>`;


/* Instagram pieces */

const icon = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const HEART = icon('<path d="M12 20.5S3.5 15.6 3.5 9.4A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.4c0 6.2-8.5 11.1-8.5 11.1Z"/>');
const SEND = icon('<path d="M21 3 10.5 13.5M21 3l-6.5 18-4-7.5L3 9.5Z"/>');
const COMMENT = icon('<path d="M20.5 12a8.5 8.5 0 1 0-3.4 6.8l3.4 1.2-1-3.6a8.400 8.400 0 0 0 1-4.400Z"/>');
const SAVE = icon('<path d="M6 3.500h12v17l-6-5-6 5Z"/>');
const LINK = icon('<path d="M10 14a4 4 0 0 0 5.700 0l3-3A4 4 0 0 0 13 5.300l-1 1M14 10a4 4 0 0 0-5.700 0l-3 3A4 4 0 0 0 11 18.700l1-1"/>');

const story = (bg, bar, body, dark = false, time = "1 h") => `
  <div class="screen story ${dark ? "dark" : ""}" style="background:${bg}">
    <div class="bars">${[0, 1, 2, 3].map(n => `<i class="${n <= bar ? "on" : ""}"></i>`).join("")}</div>
    <div class="who"><span class="ava">33</span>wwc27album <em>${time}</em><span class="x">×</span></div>
    <div class="stage">${body}</div>
    <div class="reply"><span>Send message</span>${HEART}${SEND}</div>
  </div>`;

const SCREENS = [
  () => story(INK, 0, `<div class="packet"><b>PACK<br>ONE</b><span>3 stickers. Free, like every day at 7 pm.</span></div><p class="big">Tap to open</p>`, false, "now"),
  () => story(PLUM, 1, `<p class="big">Today’s three</p><div class="fan">${sticker(1)}${sticker(2)}${sticker(0)}</div>`),
  () => story(AMBER, 2, `<p class="big" style="font-size:33px;text-align:left">“I know whose boots they are by the sound they make in the tunnel.”</p><p style="align-self:flex-start;text-align:left;font-size:16px"><b>Marta</b><br>Kit manager, Spain</p><span class="linkpill">${LINK}Meet Marta</span>`, true),
  () => `<div class="screen">
    <div class="bar"><span class="ava">33</span><div><b>wwc27album</b> and <b>marta.kit</b><small>Kit manager, Spain</small></div><span class="follow">Follow</span></div>
    <div class="crop">${portrait(0)}</div>
    <div class="icons">${HEART}${COMMENT}${SEND}${SAVE}</div>
    <p class="text"><b>marta.kit</b> I started by washing bibs for my sister’s team. Now I travel with 23 pairs of boots and nobody plays until I say the bag is ready.</p>
    <p class="text" style="color:#666">How do you become a kit manager? Swipe.</p>
  </div>`,
];


/* Fixed content */

const $ = id => document.getElementById(id);
$("hero-row").innerHTML = sticker(0) + sticker(4) + sticker(5) + blankSticker;
$("dots").innerHTML = Array.from({ length: 32 }, (_, i) => `<i class="${i < 12 ? "on" : ""}"></i>`).join("");

$("phone-vote").innerHTML = story(GREEN, 1, `
  <p class="big">One squad, one sticker</p>
  <div class="poll"><b>Spain, who should the world meet?</b>
    ${[["Marta, kit manager", 46, true], ["Irene, physio", 27], ["Alba, analyst", 18], ["Noa, left back", 9]].map(([n, p, w]) => `<div class="opt ${w ? "win" : ""}" style="--w:${p}%"><span>${n}</span><span>${p}%</span></div>`).join("")}
  </div>`);

$("phone-blank").innerHTML = story(CORAL, 3, `
  <p class="big">Which job in football would be yours?</p>
  <div style="width:172px">${blankSticker}</div>
  <span class="linkpill">Add yours</span>`);

document.querySelectorAll(".phone.inline").forEach(p => { p.innerHTML = SCREENS[p.dataset.screen](); });


/* Steps: the fixed phone changes with the text in view */

const main = $("phone-main"), steps = [...document.querySelectorAll(".step")];
let current = -1;
function go(n) {
  if (n === current) return;
  current = n;
  main.innerHTML = SCREENS[n]();
  main.classList.remove("fade"); void main.offsetWidth; main.classList.add("fade");
  steps.forEach((s, i) => s.classList.toggle("on", i === n));
}
go(0);
const seen = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && go(steps.indexOf(e.target))), { rootMargin: "-50% 0px -50% 0px" });
steps.forEach(s => seen.observe(s));


/* Album: one row per day, newest first, as in a real profile */

function album(day) {
  const n = day * 3;
  const tiles = Array.from({ length: n }, (_, k) => {
    const i = n - 1 - k;
    return `<div class="${k < 3 ? "new" : ""}">${i === 32 ? blankArt : portrait(i)}</div>`;
  }).join("");
  $("phone-album").innerHTML = `<div class="screen" style="overflow-y:auto" tabindex="0" role="group" aria-label="Album profile, day ${day}">
    <div class="prof"><div class="top"><span class="ava">33</span><div class="nums"><span><b>${n}</b>posts</span><span><b>12.4K</b>followers</span><span><b>32</b>following</span></div></div>
    <b>The 33rd Sticker</b><p>The women who make the World Cup. A new pack every day at 7 pm.</p><p style="color:#00376B">With @commongoalorg</p></div>
    <div class="grid">${tiles}</div></div>`;
  $("day").value = day;
  $("day-out").textContent = day;
  $("day-date").textContent = `${12 + day} June`;
}
album(1);
let timer;
$("day").addEventListener("input", e => { clearInterval(timer); album(+e.target.value); });


/* Things that move once, when they come into view */

const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
function once(el, fn) {
  new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { o.disconnect(); fn(); } }), { threshold: .5 }).observe(el);
}

once($("count"), () => {
  const end = () => { $("count").textContent = "~6M"; $("count-line").style.width = "100%"; };
  if (calm) return end();
  const t0 = performance.now(), from = 4715, to = 5900000;
  (function tick(t) {
    const p = Math.min(1, Math.max(0, (t - t0 - 700) / 2600)), k = p ** 3;
    $("count").textContent = Math.round(from + (to - from) * k).toLocaleString("en-US");
    $("count-line").style.width = p * 100 + "%";
    p < 1 ? requestAnimationFrame(tick) : end();
  })(t0);
});

once($("phone-album"), () => {
  if (calm) return album(11);
  let d = 1;
  timer = setInterval(() => { album(++d); if (d === 11) clearInterval(timer); }, 650);
});
