import { useState } from "react";
import { STARS } from "./constants";

// ─── C1 BADGE ─────────────────────────────────────────────────────────────────

export function C1Badge({ style={} }) {
  return (
    <span style={{
      display:"inline-flex", alignItems:"center", justifyContent:"center",
      background:"linear-gradient(135deg,#7c3aed,#4f46e5)",
      color:"#fff", fontFamily:"'Barlow Condensed',Impact,sans-serif",
      fontWeight:900, fontSize:9, letterSpacing:0.5,
      padding:"1px 4px", borderRadius:3,
      lineHeight:1.4, flexShrink:0, verticalAlign:"middle",
      ...style
    }}>C1</span>
  );
}

// ─── BELT ICONS ───────────────────────────────────────────────────────────────

export function BeltIcon({ id, size=28 }) {
  const h = size;
  const icons = {
    world: <svg height={h} viewBox="0 0 72 52" xmlns="http://www.w3.org/2000/svg" style={{display:"block"}}>
        <rect x="0" y="21" width="72" height="10" rx="2" fill="#1a1400"/>
        <rect x="1" y="12" width="16" height="28" rx="5" fill="#f0b400" stroke="#1a1400" strokeWidth="1.5"/>
        <rect x="4" y="15" width="10" height="22" rx="3" fill="none" stroke="#9a6e00" strokeWidth="1"/>
        <rect x="55" y="12" width="16" height="28" rx="5" fill="#f0b400" stroke="#1a1400" strokeWidth="1.5"/>
        <rect x="58" y="15" width="10" height="22" rx="3" fill="none" stroke="#9a6e00" strokeWidth="1"/>
        <rect x="17" y="4" width="38" height="44" rx="7" fill="#f0b400" stroke="#1a1400" strokeWidth="1.8"/>
        <rect x="21" y="8" width="30" height="36" rx="5" fill="none" stroke="#9a6e00" strokeWidth="1.2"/>
        <path d="M36,16 L44,26 L36,36 L28,26 Z" fill="#9a6e00" opacity="0.28"/>
        <circle cx="36" cy="26" r="4" fill="#ffe080" opacity="0.85"/>
        <circle cx="36" cy="26" r="2" fill="#fff" opacity="0.6"/>
      </svg>,
    womens: <svg height={h} viewBox="0 0 50 44" xmlns="http://www.w3.org/2000/svg" style={{display:"block"}}>
        <rect x="0" y="18" width="50" height="8" rx="2" fill="#1a1400"/>
        <circle cx="6" cy="22" r="5" fill="#f0b400" stroke="#1a1400" strokeWidth="1"/>
        <circle cx="6" cy="22" r="3" fill="none" stroke="#9a6e00" strokeWidth="0.8"/>
        <circle cx="44" cy="22" r="5" fill="#f0b400" stroke="#1a1400" strokeWidth="1"/>
        <circle cx="44" cy="22" r="3" fill="none" stroke="#9a6e00" strokeWidth="0.8"/>
        <rect x="13" y="2" width="24" height="40" rx="4" fill="#f0b400" stroke="#1a1400" strokeWidth="1.5"/>
        <rect x="16" y="5" width="18" height="34" rx="3" fill="none" stroke="#9a6e00" strokeWidth="0.8"/>
        <circle cx="25" cy="25" r="8" fill="#1a1400" stroke="#9a6e00" strokeWidth="0.8"/>
        <ellipse cx="25" cy="25" rx="4" ry="8" fill="none" stroke="#9a6e00" strokeWidth="0.6"/>
        <line x1="17" y1="25" x2="33" y2="25" stroke="#9a6e00" strokeWidth="0.6"/>
        <rect x="15" y="7" width="20" height="5" rx="2" fill="#9a6e00" opacity="0.4"/>
      </svg>,
    continental: <svg height={h} viewBox="0 0 68 40" xmlns="http://www.w3.org/2000/svg" style={{display:"block"}}>
        <rect x="0" y="15" width="68" height="10" rx="2" fill="#1a1000"/>
        <rect x="2" y="11" width="11" height="18" rx="2" fill="#cd7f32" stroke="#1a1000" strokeWidth="1"/>
        <rect x="55" y="11" width="11" height="18" rx="2" fill="#cd7f32" stroke="#1a1000" strokeWidth="1"/>
        <path d="M13,4 Q16,1 34,1 Q52,1 55,4 L56,10 L56,30 Q52,38 34,38 Q16,38 12,30 L12,10 Z" fill="#cd7f32" stroke="#1a1000" strokeWidth="1.5"/>
        <ellipse cx="34" cy="21" rx="14" ry="11" fill="none" stroke="#7a4a00" strokeWidth="1"/>
        <path d="M26,19 L26,26 L42,26 L42,19 L39,22 L34,17 L29,22 Z" fill="#7a4a00" opacity="0.5"/>
        <circle cx="26" cy="18" r="1.5" fill="#7a4a00" opacity="0.7"/>
        <circle cx="34" cy="15" r="1.5" fill="#7a4a00" opacity="0.7"/>
        <circle cx="42" cy="18" r="1.5" fill="#7a4a00" opacity="0.7"/>
      </svg>,
    tnt: <svg height={h} viewBox="0 0 62 44" xmlns="http://www.w3.org/2000/svg" style={{display:"block"}}>
        <rect x="0" y="17" width="62" height="10" rx="2" fill="#111"/>
        <rect x="1" y="13" width="12" height="18" rx="1" fill="#888" stroke="#111" strokeWidth="1"/>
        <rect x="3" y="15" width="8" height="14" rx="1" fill="none" stroke="#555" strokeWidth="0.75"/>
        <rect x="49" y="13" width="12" height="18" rx="1" fill="#888" stroke="#111" strokeWidth="1"/>
        <rect x="51" y="15" width="8" height="14" rx="1" fill="none" stroke="#555" strokeWidth="0.75"/>
        <circle cx="31" cy="22" r="19" fill="#ccc" stroke="#111" strokeWidth="1.5"/>
        <circle cx="31" cy="22" r="16" fill="#d8d8d8" stroke="#999" strokeWidth="0.75"/>
        <circle cx="31" cy="22" r="13" fill="none" stroke="#f0b400" strokeWidth="2"/>
        <path d="M19,28 Q31,33 43,28 L43,32 Q31,37 19,32 Z" fill="#cc2200"/>
        <circle cx="31" cy="20" r="7" fill="#f0b400" opacity="0.2"/>
      </svg>,
    tbs: <svg height={h} viewBox="0 0 62 44" xmlns="http://www.w3.org/2000/svg" style={{display:"block"}}>
        <rect x="0" y="17" width="62" height="10" rx="2" fill="#111"/>
        <rect x="1" y="13" width="12" height="18" rx="1" fill="#888" stroke="#111" strokeWidth="1"/>
        <rect x="3" y="15" width="8" height="14" rx="1" fill="none" stroke="#555" strokeWidth="0.75"/>
        <rect x="49" y="13" width="12" height="18" rx="1" fill="#888" stroke="#111" strokeWidth="1"/>
        <rect x="51" y="15" width="8" height="14" rx="1" fill="none" stroke="#555" strokeWidth="0.75"/>
        <circle cx="31" cy="22" r="19" fill="#ccc" stroke="#111" strokeWidth="1.5"/>
        <circle cx="31" cy="22" r="16" fill="#d8d8d8" stroke="#999" strokeWidth="0.75"/>
        <circle cx="31" cy="22" r="13" fill="none" stroke="#f0b400" strokeWidth="2"/>
        <path d="M19,28 Q31,33 43,28 L43,32 Q31,37 19,32 Z" fill="#00a8b8"/>
        <circle cx="31" cy="20" r="7" fill="#f0b400" opacity="0.2"/>
      </svg>,
    tagteam: <svg height={h} viewBox="0 0 62 44" xmlns="http://www.w3.org/2000/svg" style={{display:"block"}}>
        <rect x="0" y="17" width="62" height="10" rx="2" fill="#1a1000"/>
        <rect x="1" y="12" width="13" height="20" rx="2" fill="#f0b400" stroke="#1a1000" strokeWidth="1"/>
        <rect x="3" y="14" width="9" height="16" rx="1" fill="none" stroke="#9a6e00" strokeWidth="0.75"/>
        <rect x="48" y="12" width="13" height="20" rx="2" fill="#f0b400" stroke="#1a1000" strokeWidth="1"/>
        <rect x="50" y="14" width="9" height="16" rx="1" fill="none" stroke="#9a6e00" strokeWidth="0.75"/>
        <circle cx="31" cy="22" r="18" fill="#f0b400" stroke="#1a1000" strokeWidth="1.5"/>
        <circle cx="31" cy="22" r="15" fill="#1a1000" stroke="#f0b400" strokeWidth="1"/>
        <circle cx="31" cy="22" r="11" fill="#1a4a8a"/>
        <ellipse cx="31" cy="22" rx="6" ry="11" fill="none" stroke="#5080c0" strokeWidth="0.75"/>
        <line x1="20" y1="22" x2="42" y2="22" stroke="#5080c0" strokeWidth="0.75"/>
        <line x1="21" y1="17" x2="41" y2="17" stroke="#5080c0" strokeWidth="0.5"/>
        <line x1="21" y1="27" x2="41" y2="27" stroke="#5080c0" strokeWidth="0.5"/>
        <circle cx="31" cy="22" r="11" fill="none" stroke="#f0b400" strokeWidth="1"/>
      </svg>,
    ftw: <svg height={h} viewBox="0 0 66 44" xmlns="http://www.w3.org/2000/svg" style={{display:"block"}}>
        <rect x="0" y="17" width="66" height="10" rx="2" fill="#2a0e00"/>
        <circle cx="8" cy="22" r="7" fill="#ff6600" stroke="#2a0e00" strokeWidth="1.2"/>
        <circle cx="8" cy="22" r="4" fill="none" stroke="#cc4400" strokeWidth="1"/>
        <circle cx="58" cy="22" r="7" fill="#ff6600" stroke="#2a0e00" strokeWidth="1.2"/>
        <circle cx="58" cy="22" r="4" fill="none" stroke="#cc4400" strokeWidth="1"/>
        <circle cx="33" cy="22" r="18" fill="#ff6600" stroke="#2a0e00" strokeWidth="1.5"/>
        <circle cx="33" cy="22" r="15" fill="none" stroke="#cc4400" strokeWidth="1.2"/>
        <circle cx="33" cy="22" r="11" fill="#e84400" stroke="#cc4400" strokeWidth="1"/>
        <path d="M33,11 L34.5,18 L42,16 L37,22 L42,28 L34.5,26 L33,33 L31.5,26 L24,28 L29,22 L24,16 L31.5,18 Z" fill="#ff8833" opacity="0.7"/>
      </svg>,
    custom: <svg height={h} viewBox="0 0 62 44" xmlns="http://www.w3.org/2000/svg" style={{display:"block"}}>
        <rect x="0" y="17" width="62" height="10" rx="2" fill="#1a1400"/>
        <rect x="1" y="13" width="12" height="18" rx="3" fill="#c8960b" stroke="#1a1400" strokeWidth="1.2"/>
        <rect x="3" y="15" width="8" height="14" rx="2" fill="none" stroke="#f0b400" strokeWidth="0.75"/>
        <rect x="49" y="13" width="12" height="18" rx="3" fill="#c8960b" stroke="#1a1400" strokeWidth="1.2"/>
        <rect x="51" y="15" width="8" height="14" rx="2" fill="none" stroke="#f0b400" strokeWidth="0.75"/>
        <ellipse cx="31" cy="22" rx="19" ry="17" fill="#c8960b" stroke="#1a1400" strokeWidth="1.5"/>
        <ellipse cx="31" cy="22" rx="16" ry="14" fill="#d4a020" stroke="#f0b400" strokeWidth="0.75"/>
        <ellipse cx="31" cy="22" rx="13" ry="11" fill="none" stroke="#f0b400" strokeWidth="1.5"/>
        <ellipse cx="31" cy="22" rx="8" ry="7" fill="#c8960b" stroke="#f0b400" strokeWidth="1"/>
        <path d="M31,16 L32.5,20 L37,20 L33.5,23 L35,27 L31,24.5 L27,27 L28.5,23 L25,20 L29.5,20 Z" fill="#ffe080" opacity="0.8"/>
      </svg>,
  };
  const icon = icons[id] || icons.custom;
  return (
    <span style={{display:"inline-flex",alignItems:"center",height:h,flexShrink:0}}>
      {icon}
    </span>
  );
}

// ─── WRESTLER PICKER ──────────────────────────────────────────────────────────

export function WrestlerPicker({ label, value, onSelect, accentColor="#1e6bff", roster=[], status={}, champs={}, matchLog=[], contenders={}, gender=null }) {
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  function getAutoHotCold(name) {
    const ms = matchLog.filter(m => m.wrestlers?.includes(name)).slice(-3);
    if (ms.length < 3) return null;
    if (ms.every(m => m.winner===name)) return "hot";
    if (ms.every(m => m.winner!==name && m.winner!=="Draw")) return "cold";
    return null;
  }
  function getHotCold(name) { const s=status[name]; return s?.hotCold||getAutoHotCold(name); }
  function isChamp(name) { return Object.values(champs).some(c=>{ const h=c.holder||""; return h===name||h.includes(` & ${name}`)||h.startsWith(`${name} &`); }); }
  function isContender(name) { return Object.values(contenders).some(c=>c===name); }

  const filtered = [...roster]
    .filter(r => !gender || r.gender === gender)
    .sort((a,b) => a.name.localeCompare(b.name))
    .map(r => r.name)
    .filter(n => n.toLowerCase().includes(search.toLowerCase()));

  function pick(name) { onSelect(name); setSearch(""); setOpen(false); }
  function clear() { onSelect(""); setSearch(""); }

  return (
    <div style={{ marginBottom:8, position:"relative" }}>
      {label && <div style={{ fontSize:8, color:"#555", letterSpacing:2, marginBottom:4 }}>{label}</div>}
      <div onClick={()=>setOpen(o=>!o)} style={{ background:"#12141f", border:`1px solid ${open?"#555":value?accentColor+"66":"#252535"}`, borderRadius:4, padding:"7px 10px", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
        <span style={{ fontSize:13, color:value?"#fff":"#444" }}>
          {value ? <>{value}{status[value]?.injured&&" 🤕"}{getHotCold(value)==="hot"&&" 🔥"}{getHotCold(value)==="cold"&&" 🥶"}{isChamp(value)&&<> <span style={{display:"inline-flex",alignItems:"center",verticalAlign:"middle"}}><BeltIcon id={Object.entries(champs).find(([,c])=>{const h=c.holder||""; return h===value||h.includes(` & ${value}`)||h.startsWith(`${value} &`);})?.[0]||"custom"} size={14} /></span></>}{isContender(value)&&<> <C1Badge /></>}</> : "Select wrestler..."}
        </span>
        <div style={{ display:"flex", gap:6, alignItems:"center" }}>
          {value && <span onMouseDown={e=>{e.stopPropagation();clear();}} style={{ fontSize:11, color:"#ff444466", cursor:"pointer" }}>✕</span>}
          <span style={{ fontSize:9, color:"#444" }}>{open?"▲":"▼"}</span>
        </div>
      </div>
      {open && (
        <div style={{ position:"absolute", top:"100%", left:0, right:0, background:"#12141f", border:"1px solid #2a2a3a", borderRadius:5, zIndex:99, boxShadow:"0 8px 24px #000a" }}>
          <div style={{ padding:"6px 8px", borderBottom:"1px solid #1e1e2e" }}>
            <input autoFocus className="inp" placeholder="Search..." value={search} onChange={e=>setSearch(e.target.value)} onClick={e=>e.stopPropagation()} style={{ padding:"5px 8px", fontSize:12 }} />
          </div>
          <div style={{ maxHeight:200, overflowY:"auto" }}>
            {filtered.length===0 ? <div style={{ padding:"10px 12px", fontSize:11, color:"#444" }}>No results</div>
              : filtered.map(n => {
                const inj=status[n]?.injured; const hc=getHotCold(n); const champ=isChamp(n); const contender=isContender(n);
                return (
                  <div key={n} onMouseDown={()=>pick(n)} style={{ padding:"8px 12px", fontSize:13, color:n===value?accentColor:inj?"#666":"#ccc", background:n===value?accentColor+"15":"transparent", cursor:"pointer", borderBottom:"1px solid #14141e", fontWeight:n===value?700:400, display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                    <span>{n===value?"✓ ":""}{n}</span>
                    <span style={{ fontSize:12, marginLeft:6, flexShrink:0, display:"flex", alignItems:"center", gap:3 }}>{inj&&"🤕"}{hc==="hot"&&"🔥"}{hc==="cold"&&"🥶"}{champ&&<BeltIcon id={Object.entries(champs).find(([,c])=>{const h=c.holder||""; return h===n||h.includes(` & ${n}`)||h.startsWith(`${n} &`);})?.[0]||"custom"} size={14} />}{contender&&<C1Badge />}</span>
                  </div>
                );
              })}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── STAR RATING ──────────────────────────────────────────────────────────────

export function StarRating({ value, onChange }) {
  const [hover, setHover] = useState(null);
  function getVal(e, s) {
    const rect = e.currentTarget.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    return clientX - rect.left < rect.width / 2 ? s - 0.5 : s;
  }
  const display = hover !== null ? hover : value;
  return (
    <div style={{ display:"flex", gap:2, alignItems:"center" }}>
      {STARS.map(s => {
        const full = display >= s;
        const half = !full && display >= s - 0.5;
        return (
          <span key={s}
            style={{ fontSize:20, cursor:"pointer", position:"relative", lineHeight:1 }}
            onMouseMove={e => setHover(getVal(e, s))}
            onMouseLeave={() => setHover(null)}
            onClick={e => { const v = getVal(e, s); onChange(value === v ? 0 : v); }}
          >
            <span style={{ color:"#2a2a3a" }}>★</span>
            <span style={{ position:"absolute", left:0, top:0, width:full?"100%":half?"50%":"0%", overflow:"hidden", color:"#f0b400" }}>★</span>
          </span>
        );
      })}
      {value > 0 && <span style={{ fontSize:10, color:"#f0b400", marginLeft:4 }}>{value}★</span>}
    </div>
  );
}

// ─── NOTES INPUT ──────────────────────────────────────────────────────────────

export function NotesInput({ value, onChange, placeholder="Notes..." }) {
  const [local, setLocal] = useState(value||"");
  const prev = useState(value)[0];
  if (value !== prev && value !== local) setLocal(value||"");
  return (
    <input
      className="inp"
      placeholder={placeholder}
      value={local}
      onChange={e => setLocal(e.target.value)}
      onBlur={() => onChange(local)}
      style={{marginTop:6, fontSize:11, padding:"4px 7px"}}
    />
  );
}
