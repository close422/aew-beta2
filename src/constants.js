export const INIT_ROSTER = [
  { name: "Kenny Omega", gender: "M" }, { name: "CM Punk", gender: "M" },
  { name: "MJF", gender: "M" }, { name: "Jon Moxley", gender: "M" },
  { name: "Chris Jericho", gender: "M" }, { name: "Cody Rhodes", gender: "M" },
  { name: "Darby Allin", gender: "M" }, { name: "Sting", gender: "M" },
  { name: "Wardlow", gender: "M" }, { name: "Ricky Starks", gender: "M" },
  { name: "Adam Cole", gender: "M" }, { name: "Hangman Adam Page", gender: "M" },
  { name: "Andrade El Idolo", gender: "M" }, { name: "Brian Cage", gender: "M" },
  { name: "Bryan Danielson", gender: "M" }, { name: "Christian Cage", gender: "M" },
  { name: "Chuck Taylor", gender: "M" }, { name: "Dustin Rhodes", gender: "M" },
  { name: "Eddie Kingston", gender: "M" }, { name: "Jeff Hardy", gender: "M" },
  { name: "John Silver", gender: "M" }, { name: "Jungle Boy", gender: "M" },
  { name: "Lance Archer", gender: "M" }, { name: "Luchasaurus", gender: "M" },
  { name: "Malakai Black", gender: "M" }, { name: "Matt Jackson", gender: "M" },
  { name: "Miro", gender: "M" }, { name: "Mr. Brodie Lee", gender: "M" },
  { name: "Nick Jackson", gender: "M" }, { name: "Orange Cassidy", gender: "M" },
  { name: "Owen Hart", gender: "M" }, { name: "Pac", gender: "M" },
  { name: "Paul Wight", gender: "M" }, { name: "Penta El Zero Miedo", gender: "M" },
  { name: "Powerhouse Hobbs", gender: "M" }, { name: "Rey Fenix", gender: "M" },
  { name: "Sammy Guevara", gender: "M" }, { name: "Scorpio Sky", gender: "M" },
  { name: "Trent Beretta", gender: "M" },
  { name: "Abadon", gender: "F" }, { name: "Anna Jay", gender: "F" },
  { name: "Britt Baker D.M.D.", gender: "F" }, { name: "Hikaru Shida", gender: "F" },
  { name: "Jade Cargill", gender: "F" }, { name: "Kris Statlander", gender: "F" },
  { name: "Nyla Rose", gender: "F" }, { name: "Riho", gender: "F" },
  { name: "Ruby Soho", gender: "F" }, { name: "Tay Melo", gender: "F" },
  { name: "Thunder Rosa", gender: "F" }, { name: "Yuka Sakazaki", gender: "F" },
  { name: "Dax Harwood", gender: "M" }, { name: "Cash Wheeler", gender: "M" },
  { name: "Keith Lee", gender: "M" }, { name: "The Bunny", gender: "F" },
  { name: "HOOK", gender: "M" }, { name: "Danhausen", gender: "M" },
  { name: "Matt Hardy", gender: "M" }, { name: "Broken Matt Hardy", gender: "M" },
  { name: "Anthony Bowens", gender: "M" }, { name: "Max Caster", gender: "M" },
  { name: "Toni Storm", gender: "F" }, { name: "Jamie Hayter", gender: "F" },
  { name: "Claudio Castagnoli", gender: "M" }, { name: "Swerve Strickland", gender: "M" },
  { name: "Samoa Joe", gender: "M" }, { name: "Jay White", gender: "M" },
  { name: "Adam Copeland", gender: "M" },
];

export const TITLES = [
  { id: "world",       name: "AEW World Championship",          type: "Singles",  color: "#f0b400", emoji: "👑", defaultChamp: "MJF" },
  { id: "womens",      name: "AEW Women's World Championship",  type: "Singles",  color: "#e040c0", emoji: "👑", defaultChamp: "Thunder Rosa" },
  { id: "continental", name: "AEW Continental Championship",    type: "Singles",  color: "#cd7f32", emoji: "🌍", defaultChamp: "Samoa Joe" },
  { id: "tnt",         name: "TNT Championship",                type: "Singles",  color: "#1e6bff", emoji: "🏆", defaultChamp: "Darby Allin" },
  { id: "tbs",         name: "TBS Championship",                type: "Singles",  color: "#00bcd4", emoji: "🏆", defaultChamp: "Jade Cargill" },
  { id: "tagteam",     name: "AEW World Tag Team Championship", type: "Tag Team", color: "#66cc88", emoji: "🤝", defaultChamp: "Nick Jackson & Matt Jackson" },
  { id: "ftw",         name: "FTW Championship",                type: "Singles",  color: "#ff5533", emoji: "🔥", defaultChamp: "Ricky Starks" },
];

export const MATCH_TYPES = [
  "Singles", "Tag Team", "Triple Threat", "Fatal 4-Way",
  "Ladder", "Tables", "Cage", "Last Man Standing",
  "Falls Count Anywhere", "Lights Out / Unsanctioned",
  "Exploding Barbed Wire", "Casino Battle Royale", "Other",
];

export const AEW_PPVS = [
  "Revolution", "Dynasty", "Double or Nothing", "Forbidden Door",
  "All In", "All Out", "WrestleDream", "Full Gear", "Worlds End",
];

export const INIT_LEAGUE = {
  blue: ["Wrestler 1","Wrestler 2","Wrestler 3","Wrestler 4","Wrestler 5","Wrestler 6"],
  gold: ["Wrestler A","Wrestler B","Wrestler C","Wrestler D","Wrestler E","Wrestler F"],
};

export const STARS = [1,2,3,4,5];

export const LC = {
  blue: { bg:"#0a1628", accent:"#1e6bff", badge:"#1e3a7a", text:"#7eb8ff" },
  gold: { bg:"#1a1200", accent:"#f0b400", badge:"#7a5a00", text:"#ffd84d" },
};

export function genMatches(w) {
  const m = [];
  for (let i = 0; i < w.length; i++)
    for (let j = i+1; j < w.length; j++) m.push({ w1:w[i], w2:w[j], result:null });
  return m;
}

export function calcStandings(wrestlers, matches) {
  const s = {};
  wrestlers.forEach(w => { s[w] = { pts:0, w:0, d:0, l:0, p:0 }; });
  matches.forEach(m => {
    if (!m.result) return;
    s[m.w1].p++; s[m.w2].p++;
    if (m.result==="w1") { s[m.w1].pts+=3; s[m.w1].w++; s[m.w2].l++; }
    else if (m.result==="w2") { s[m.w2].pts+=3; s[m.w2].w++; s[m.w1].l++; }
    else { s[m.w1].pts++; s[m.w1].d++; s[m.w2].pts++; s[m.w2].d++; }
  });
  return Object.entries(s).map(([name,v])=>({name,...v})).sort((a,b)=>{
    if (b.pts!==a.pts) return b.pts-a.pts;
    const h=matches.find(m=>(m.w1===a.name&&m.w2===b.name)||(m.w1===b.name&&m.w2===a.name));
    if (h?.result) return ((h.w1===a.name&&h.result==="w1")||(h.w2===a.name&&h.result==="w2"))?-1:1;
    return 0;
  });
}
