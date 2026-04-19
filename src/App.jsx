import { useState, useEffect, useRef } from 'react';
import {
  INIT_ROSTER,
  TITLES,
  AEW_PPVS,
  INIT_LEAGUE,
  genMatches,
  calcStandings,
} from './constants';
import { BeltIcon } from './components';
import RosterPage from './pages/RosterPage';
import MatchesPage from './pages/MatchesPage';
import TitlesPage from './pages/TitlesPage';
import StablesPage from './pages/StablesPage';
import OwenPage from './pages/OwenPage';
import TournamentPage from './pages/TournamentPage';
import { ScrapbookPage, DataPage } from './pages/ScrapbookAndDataPage';

const SAVE_KEY = 'aew-ff-tracker-v1';

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@400;600;700;900&display=swap');
  * { box-sizing:border-box; margin:0; padding:0; }
  ::-webkit-scrollbar{width:4px;} ::-webkit-scrollbar-thumb{background:#2a2a3a;border-radius:2px;}
  .btn{border:none;cursor:pointer;font-family:inherit;font-weight:700;letter-spacing:1px;text-transform:uppercase;border-radius:3px;transition:all 0.12s;}
  .btn:hover{filter:brightness(1.15);}
  .inp{background:#12141f;border:1px solid #252535;color:#fff;font-family:inherit;font-size:15px;padding:9px 11px;border-radius:4px;width:100%;}
  .inp:focus{outline:none;border-color:#555;} select.inp{cursor:pointer;}
  @keyframes fi{from{opacity:0;transform:translateY(4px);}to{opacity:1;transform:translateY(0);}}
  .fi{animation:fi 0.2s ease forwards;}
  @keyframes pulse{0%,100%{box-shadow:0 0 28px #f0b40055;}50%{box-shadow:0 0 55px #f0b400aa;}}
  .pulse{animation:pulse 2s ease-in-out infinite;}
  .overlay{position:fixed;inset:0;background:#000b;display:flex;align-items:center;justify-content:center;z-index:200;}
  .modal{background:#0f1120;border:1px solid #2a2a40;border-radius:10px;padding:22px;width:90%;max-width:320px;}
  textarea.inp{resize:vertical;min-height:120px;font-size:14px;line-height:1.5;}
  .nav-tabs{display:flex;overflow-x:auto;gap:0;scrollbar-width:none;-webkit-overflow-scrolling:touch;}
  .nav-tabs::-webkit-scrollbar{display:none;}
  .nav-wrap{position:relative;} .nav-wrap::after{content:"";position:absolute;right:0;top:0;bottom:0;width:28px;background:linear-gradient(to right,transparent,#060810 85%);pointer-events:none;z-index:2;}
`;

const navItems = [
  ['roster', '🤼 ROSTER'],
  ['matches', '📋 MATCHES'],
  ['titles', 'TITLES'],
  ['stables', '🤲 STABLES'],
  ['owen', '💜 OWEN'],
  ['tournament', '🏆 C2'],
  ['scrapbook', '📓 NOTES'],
  ['data', '💾 DATA'],
];

const emptyBracket = () => ({
  qf: [
    { id: 'qf1', w1: '', w2: '', result: null, stars: 0, notes: '' },
    { id: 'qf2', w1: '', w2: '', result: null, stars: 0, notes: '' },
    { id: 'qf3', w1: '', w2: '', result: null, stars: 0, notes: '' },
    { id: 'qf4', w1: '', w2: '', result: null, stars: 0, notes: '' },
  ],
  sf: [
    { id: 'sf1', result: null, stars: 0, notes: '' },
    { id: 'sf2', result: null, stars: 0, notes: '' },
  ],
  final: { result: null, stars: 0, notes: '' },
});

const INIT_STABLES = [
  {
    id: 's1',
    name: 'The Young Bucks',
    members: ['Nick Jackson', 'Matt Jackson'],
    type: 'Tag Team',
  },
  {
    id: 's2',
    name: 'Lucha Brothers',
    members: ['Penta El Zero Miedo', 'Rey Fenix'],
    type: 'Tag Team',
  },
  {
    id: 's3',
    name: 'FTR',
    members: ['Dax Harwood', 'Cash Wheeler'],
    type: 'Tag Team',
  },
  {
    id: 's4',
    name: 'The Acclaimed',
    members: ['Anthony Bowens', 'Max Caster'],
    type: 'Tag Team',
  },
  {
    id: 's5',
    name: 'The Hardys',
    members: ['Matt Hardy', 'Jeff Hardy'],
    type: 'Tag Team',
  },
  {
    id: 's6',
    name: 'Hookhausen',
    members: ['HOOK', 'Danhausen'],
    type: 'Tag Team',
  },
  {
    id: 's8',
    name: 'Best Friends',
    members: ['Chuck Taylor', 'Trent Beretta'],
    type: 'Tag Team',
  },
  {
    id: 's9',
    name: 'Death Triangle',
    members: ['Pac', 'Penta El Zero Miedo', 'Rey Fenix'],
    type: 'Stable',
  },
  {
    id: 's10',
    name: 'Death Riders',
    members: ['Jon Moxley', 'Claudio Castagnoli'],
    type: 'Tag Team',
  },
  {
    id: 's11',
    name: 'The Inner Circle',
    members: ['Chris Jericho', 'Sammy Guevara', 'Wardlow', 'Tay Melo'],
    type: 'Stable',
  },
  {
    id: 's12',
    name: 'The Elite',
    members: [
      'Kenny Omega',
      'Nick Jackson',
      'Matt Jackson',
      'Adam Cole',
      'Hangman Adam Page',
    ],
    type: 'Stable',
  },
];

export default function AEWtracker() {
  const [page, setPage] = useState('roster');

  // ── Roster ──
  const [roster, setRoster] = useState(INIT_ROSTER);
  const [records, setRecords] = useState(() => {
    const r = {};
    INIT_ROSTER.forEach((w) => {
      r[w.name] = { w: 0, l: 0, d: 0 };
    });
    return r;
  });
  const [rosterFilter, setRosterFilter] = useState('all');
  const [rosterSearch, setRosterSearch] = useState('');
  const [rosterSort, setRosterSort] = useState('name');
  const [logModal, setLogModal] = useState(null);
  const [expandStatus, setExpandStatus] = useState(null);
  const [addWrestlerOpen, setAddWrestlerOpen] = useState(false);
  const [newWName, setNewWName] = useState('');
  const [newWGender, setNewWGender] = useState('M');
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [status, setStatus] = useState(() => {
    const s = {};
    INIT_ROSTER.forEach((w) => {
      s[w.name] = { hotCold: null, injured: false, injuryNote: '' };
    });
    return s;
  });

  // ── Titles ──
  const [champs, setChamps] = useState(() => {
    const c = {};
    TITLES.forEach((t) => {
      c[t.id] = { holder: t.defaultChamp, since: '' };
    });
    return c;
  });
  const [titleHistory, setTitleHistory] = useState(() => {
    const h = {};
    TITLES.forEach((t) => {
      h[t.id] = [];
    });
    return h;
  });
  const [editingTitle, setEditingTitle] = useState(null);
  const [newChamp, setNewChamp] = useState('');
  const [newChamp2, setNewChamp2] = useState('');
  const [newSince, setNewSince] = useState('');
  const [expandTitleHistory, setExpandTitleHistory] = useState({});
  const [contenders, setContenders] = useState(() => {
    const c = {};
    TITLES.forEach((t) => {
      c[t.id] = '';
    });
    return c;
  });
  const [editingContender, setEditingContender] = useState(null);
  const [customTitles, setCustomTitles] = useState([]);
  const [deletedDefaultTitles, setDeletedDefaultTitles] = useState(new Set());
  const [createTitleOpen, setCreateTitleOpen] = useState(false);
  const [newTitleName, setNewTitleName] = useState('');
  const [newTitleType, setNewTitleType] = useState('Singles');
  const [newTitleColor, setNewTitleColor] = useState('#f0b400');
  const [customPPVs, setCustomPPVs] = useState([]);
  const [deletedDefaultPPVs, setDeletedDefaultPPVs] = useState(new Set());
  const [confirmDeletePPV, setConfirmDeletePPV] = useState(null);
  const [confirmDeleteTitle, setConfirmDeleteTitle] = useState(null);
  const [createPPVOpen, setCreatePPVOpen] = useState(false);
  const [newPPVName, setNewPPVName] = useState('');

  // ── Matches ──
  const [matchTab, setMatchTab] = useState('dynamite');
  const [dmType, setDmType] = useState('Singles');
  const [dmWrestlers, setDmWrestlers] = useState(['', '']);
  const [dmCBRWinner, setDmCBRWinner] = useState('');
  const [dmTitle, setDmTitle] = useState('');
  const [dmContenderTitle, setDmContenderTitle] = useState('');
  const [dmNotes, setDmNotes] = useState('');
  const [dmStars, setDmStars] = useState(0);
  const [dmResult, setDmResult] = useState(null);
  const [otherMatchName, setOtherMatchName] = useState('');
  const [otherMatchSubtype, setOtherMatchSubtype] = useState('Singles');
  const [dmOtherName, setDmOtherName] = useState('');
  const [dmOtherSubtype, setDmOtherSubtype] = useState('Singles');
  const [rpType, setRpType] = useState('Singles');
  const [rpWrestlers, setRpWrestlers] = useState(['', '']);
  const [rpCBRWinner, setRpCBRWinner] = useState('');
  const [rpTitle, setRpTitle] = useState('');
  const [rpContenderTitle, setRpContenderTitle] = useState('');
  const [rpNotes, setRpNotes] = useState('');
  const [rpStars, setRpStars] = useState(0);
  const [rpResult, setRpResult] = useState(null);
  const [rpOtherName, setRpOtherName] = useState('');
  const [rpOtherSubtype, setRpOtherSubtype] = useState('Singles');
  const [ppvName, setPpvName] = useState('');
  const [ppvCard, setPpvCard] = useState([]);
  const [ppvSlot, setPpvSlot] = useState({
    wrestlers: ['', ''],
    type: 'Singles',
    title: '',
    contenderTitle: '',
    stars: 0,
  });
  const [ppvSegType, setPpvSegType] = useState('debut');
  const [ppvSegWrestler, setPpvSegWrestler] = useState('');
  const [ppvSegName, setPpvSegName] = useState('');
  const [matchLog, setMatchLog] = useState([]);
  const [histFilter, setHistFilter] = useState('all');
  const [expandShow, setExpandShow] = useState({});

  // ── Tournament ──
  const [leagueNames, setLeagueNames] = useState(INIT_LEAGUE);
  const [blueMatches, setBlueMatches] = useState(genMatches(INIT_LEAGUE.blue));
  const [goldMatches, setGoldMatches] = useState(genMatches(INIT_LEAGUE.gold));
  const [sfResults, setSfResults] = useState([null, null]);
  const [finalResult, setFinalResult] = useState(null);
  const [leagueTab, setLeagueTab] = useState('blue');
  const [editMode, setEditMode] = useState(false);
  const [editNames, setEditNames] = useState({
    blue: [...INIT_LEAGUE.blue],
    gold: [...INIT_LEAGUE.gold],
  });
  const [c2FinalStars, setC2FinalStars] = useState(0);
  const [c2FinalNotes, setC2FinalNotes] = useState('');
  const [c2PPV, setC2PPV] = useState('Worlds End');

  // ── Owen ──
  const [owenTab, setOwenTab] = useState('mens');
  const [owenMens, setOwenMens] = useState(emptyBracket());
  const [owenWomens, setOwenWomens] = useState(emptyBracket());
  const [owenPPV, setOwenPPV] = useState('Double or Nothing');

  // ── Stables ──
  const [stables, setStables] = useState(INIT_STABLES);
  const [stableForm, setStableForm] = useState({ name: '', members: ['', ''] });
  const [stableFilter, setStableFilter] = useState('all');
  const [expandStable, setExpandStable] = useState(null);
  const [editingStable, setEditingStable] = useState(null);
  const [createStableOpen, setCreateStableOpen] = useState(false);

  // ── Scrapbook ──
  const [scrapbook, setScrapbook] = useState('');

  // ── UI ──
  const [storageReady, setStorageReady] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');
  const [exportText, setExportText] = useState('');
  const [importText, setImportText] = useState('');
  const [importStatus, setImportStatus] = useState('');
  const exportTextRef = useRef(null);

  // ─────────────────────────────────────────────────────────────────────────
  // DERIVED STATE
  // ─────────────────────────────────────────────────────────────────────────

  function getAutoHotCold(name) {
    const ms = matchLog.filter((m) => m.wrestlers?.includes(name)).slice(-3);
    if (ms.length < 3) return null;
    if (ms.every((m) => m.winner === name)) return 'hot';
    if (ms.every((m) => m.winner !== name && m.winner !== 'Draw'))
      return 'cold';
    return null;
  }
  function getHotCold(name) {
    const s = status[name];
    return s?.hotCold || getAutoHotCold(name);
  }
  function setHotColdOverride(name, val) {
    setStatus((p) => ({ ...p, [name]: { ...p[name], hotCold: val } }));
  }
  function toggleInjured(name) {
    setStatus((p) => ({
      ...p,
      [name]: { ...p[name], injured: !p[name]?.injured },
    }));
  }
  function setInjuryNote(name, note) {
    setStatus((p) => ({ ...p, [name]: { ...p[name], injuryNote: note } }));
  }

  const allTitles = [
    ...TITLES.filter((t) => !deletedDefaultTitles.has(t.id)),
    ...customTitles,
  ];
  const allPPVs = [
    ...AEW_PPVS.filter((p) => !deletedDefaultPPVs.has(p)),
    ...customPPVs,
  ];

  function getChampionBelts(name) {
    return allTitles.filter((t) => {
      const h = champs[t.id]?.holder || '';
      return (
        h === name || h.includes(` & ${name}`) || h.startsWith(`${name} &`)
      );
    });
  }
  function getContenderBelts(name) {
    return allTitles.filter((t) => contenders[t.id] === name);
  }

  const filteredRoster = roster
    .filter((w) => {
      if (rosterFilter === 'men') return w.gender === 'M';
      if (rosterFilter === 'women') return w.gender === 'F';
      if (rosterFilter === 'hot') return getHotCold(w.name) === 'hot';
      if (rosterFilter === 'cold') return getHotCold(w.name) === 'cold';
      if (rosterFilter === 'injured') return status[w.name]?.injured;
      if (rosterFilter === 'contenders')
        return getContenderBelts(w.name).length > 0;
      if (rosterFilter === 'champions')
        return getChampionBelts(w.name).length > 0;
      return true;
    })
    .filter((w) => w.name.toLowerCase().includes(rosterSearch.toLowerCase()))
    .sort((a, b) => {
      const ra = records[a.name] || { w: 0, l: 0, d: 0 };
      const rb = records[b.name] || { w: 0, l: 0, d: 0 };
      if (rosterSort === 'wins') return rb.w - ra.w;
      if (rosterSort === 'losses') return rb.l - ra.l;
      if (rosterSort === 'pct') {
        const pa = ra.w + ra.l + ra.d > 0 ? ra.w / (ra.w + ra.l + ra.d) : 0;
        const pb = rb.w + rb.l + rb.d > 0 ? rb.w / (rb.w + rb.l + rb.d) : 0;
        return pb - pa;
      }
      return a.name.localeCompare(b.name);
    });

  // Owen helpers
  function getOwen() {
    return owenTab === 'mens' ? owenMens : owenWomens;
  }
  function setOwen(fn) {
    if (owenTab === 'mens') setOwenMens(fn);
    else setOwenWomens(fn);
  }
  function getQFWinner(bracket, idx) {
    const m = bracket.qf[idx];
    if (!m.result) return null;
    return m.result === 'w1' ? m.w1 : m.w2;
  }
  function getSFWinner(bracket, idx) {
    const s = bracket.sf[idx];
    if (!s.result) return null;
    const w1 = idx === 0 ? getQFWinner(bracket, 0) : getQFWinner(bracket, 2);
    const w2 = idx === 0 ? getQFWinner(bracket, 1) : getQFWinner(bracket, 3);
    return s.result === 'w1' ? w1 : w2;
  }

  // Tournament helpers
  const blueS = calcStandings(leagueNames.blue, blueMatches);
  const goldS = calcStandings(leagueNames.gold, goldMatches);
  const allBlueLogged = blueMatches.every((m) => m.logged);
  const allGoldLogged = goldMatches.every((m) => m.logged);
  const semis =
    allBlueLogged && allGoldLogged
      ? [
          {
            w1: blueS[0]?.name,
            w2: goldS[1]?.name,
            label: 'SF1: Blue #1 vs Gold #2',
          },
          {
            w1: goldS[0]?.name,
            w2: blueS[1]?.name,
            label: 'SF2: Gold #1 vs Blue #2',
          },
        ]
      : null;
  const tournamentChamp =
    finalResult !== null && semis
      ? finalResult === 0
        ? sfResults[0] === 'w1'
          ? semis[0].w1
          : semis[0].w2
        : sfResults[1] === 'w1'
        ? semis[1].w1
        : semis[1].w2
      : null;

  // Match history helpers
  const filteredLog =
    histFilter === 'all'
      ? matchLog
      : matchLog.filter((m) => m.showType === histFilter);
  const grouped = filteredLog.reduce((acc, m) => {
    (acc[m.show] = acc[m.show] || []).push(m);
    return acc;
  }, {});
  const filteredShows = Object.keys(grouped).reverse();

  // Stables filter
  const filteredStables = stables.filter((s) => {
    if (stableFilter === 'tag') return s.type === 'Tag Team';
    if (stableFilter === 'stable') return s.type === 'Stable';
    return true;
  });

  // ─────────────────────────────────────────────────────────────────────────
  // ACTIONS
  // ─────────────────────────────────────────────────────────────────────────

  function addWrestler() {
    if (!newWName.trim()) return;
    const w = { name: newWName.trim(), gender: newWGender };
    setRoster((p) => [...p, w]);
    setRecords((p) => ({ ...p, [w.name]: { w: 0, l: 0, d: 0 } }));
    setStatus((p) => ({
      ...p,
      [w.name]: { hotCold: null, injured: false, injuryNote: '' },
    }));
    setNewWName('');
    setAddWrestlerOpen(false);
  }
  function deleteWrestler(name) {
    setRoster((p) => p.filter((w) => w.name !== name));
    setConfirmDelete(null);
    setExpandStatus(null);
  }
  function resetRecord(name) {
    setRecords((p) => ({ ...p, [name]: { w: 0, l: 0, d: 0 } }));
  }

  function addCustomTitle() {
    if (!newTitleName.trim()) return;
    const id = `custom-${Date.now()}`;
    const t = {
      id,
      name: newTitleName.trim(),
      type: newTitleType,
      color: newTitleColor,
      emoji: '🏆',
      defaultChamp: '',
      custom: true,
    };
    setCustomTitles((p) => [...p, t]);
    setChamps((p) => ({ ...p, [id]: { holder: 'Vacant', since: '' } }));
    setTitleHistory((p) => ({ ...p, [id]: [] }));
    setContenders((p) => ({ ...p, [id]: '' }));
    setNewTitleName('');
    setCreateTitleOpen(false);
  }
  function deleteCustomTitle(id) {
    setCustomTitles((p) => p.filter((t) => t.id !== id));
    setChamps((p) => {
      const n = { ...p };
      delete n[id];
      return n;
    });
    setTitleHistory((p) => {
      const n = { ...p };
      delete n[id];
      return n;
    });
    setContenders((p) => {
      const n = { ...p };
      delete n[id];
      return n;
    });
  }
  function deleteAnyTitle(id) {
    if (customTitles.find((t) => t.id === id)) deleteCustomTitle(id);
    else setDeletedDefaultTitles((p) => new Set([...p, id]));
  }
  function addCustomPPV() {
    if (!newPPVName.trim()) return;
    setCustomPPVs((p) => [...p, newPPVName.trim()]);
    setNewPPVName('');
    setCreatePPVOpen(false);
  }
  function deleteCustomPPV(name) {
    setCustomPPVs((p) => p.filter((n) => n !== name));
  }

  function changeChampion(id) {
    const isTag = id === 'tagteam';
    const holder = isTag
      ? newChamp && newChamp2
        ? `${newChamp} & ${newChamp2}`
        : ''
      : newChamp;
    if (!holder.trim()) return;
    setTitleHistory((p) => ({
      ...p,
      [id]: [
        {
          holder: champs[id].holder,
          since: champs[id].since,
          lost: newSince || '—',
        },
        ...p[id],
      ],
    }));
    setChamps((p) => ({
      ...p,
      [id]: { holder: holder.trim(), since: newSince },
    }));
    setEditingTitle(null);
    setNewChamp('');
    setNewChamp2('');
    setNewSince('');
  }

  // ── Helper: apply a title change (winner beats current champ) ──
  function applyTitleChange(titleId, winner, date) {
    if (!titleId || !winner || winner === 'Draw') return;
    setTitleHistory((p) => ({
      ...p,
      [titleId]: [
        {
          holder: champs[titleId]?.holder || 'Vacant',
          since: champs[titleId]?.since || '',
          lost: date,
        },
        ...(p[titleId] || []),
      ],
    }));
    setChamps((p) => ({ ...p, [titleId]: { holder: winner, since: date } }));
  }

  function slotsForType(type, subtype) {
    if (type === 'Tag Team' || (type === 'Other' && subtype === 'Tag Team'))
      return 4;
    if (
      type === 'Triple Threat' ||
      (type === 'Other' && subtype === 'Triple Threat')
    )
      return 3;
    if (
      type === 'Fatal 4-Way' ||
      (type === 'Other' && subtype === 'Fatal 4-Way')
    )
      return 4;
    if (type === 'Casino Battle Royale') return 0;
    return 2;
  }
  function handleDmTypeChange(type) {
    setDmType(type);
    setDmResult(null);
    if (type !== 'Other') {
      setDmOtherName('');
      setDmOtherSubtype('Singles');
    }
    const slots = slotsForType(
      type,
      type === 'Other' ? 'Singles' : otherMatchSubtype
    );
    if (slots === 0) {
      setDmWrestlers([]);
      return;
    }
    setDmWrestlers((p) => {
      const n = [...p];
      while (n.length < slots) n.push('');
      return n.slice(0, slots);
    });
  }
  function handleRpTypeChange(type) {
    setRpType(type);
    setRpResult(null);
    if (type !== 'Other') {
      setRpOtherName('');
      setRpOtherSubtype('Singles');
    }
    const slots = slotsForType(
      type,
      type === 'Other' ? 'Singles' : otherMatchSubtype
    );
    if (slots === 0) {
      setRpWrestlers([]);
      return;
    }
    setRpWrestlers((p) => {
      const n = [...p];
      while (n.length < slots) n.push('');
      return n.slice(0, slots);
    });
  }
  function applyToRecords(wrestlers, winnerIdx, matchType) {
    const isTag = matchType === 'Tag Team';
    setRecords((prev) => {
      const next = { ...prev };
      wrestlers.forEach((name, i) => {
        if (!name) return;
        const r = next[name] || { w: 0, l: 0, d: 0 };
        if (winnerIdx === 'draw') {
          next[name] = { ...r, d: r.d + 1 };
        } else if (isTag || winnerIdx === 'teamA' || winnerIdx === 'teamB') {
          const winTeamA = winnerIdx === 'teamA';
          const onTeamA = i <= 1;
          if (winTeamA ? onTeamA : !onTeamA) next[name] = { ...r, w: r.w + 1 };
          else next[name] = { ...r, l: r.l + 1 };
        } else {
          if (i === winnerIdx) next[name] = { ...r, w: r.w + 1 };
          else next[name] = { ...r, l: r.l + 1 };
        }
      });
      return next;
    });
  }
  function applyContenderUpdate(titleId, wrestler) {
    if (titleId && wrestler)
      setContenders((p) => ({ ...p, [titleId]: wrestler }));
  }

  function updateDmOtherSubtype(subtype) {
    setDmOtherSubtype(subtype);
    const slots = slotsForType('Other', subtype);
    if (slots === 0) {
      setDmWrestlers([]);
      return;
    }
    setDmWrestlers((p) => {
      const n = [...p];
      while (n.length < slots) n.push('');
      return n.slice(0, slots);
    });
  }
  function updateRpOtherSubtype(subtype) {
    setRpOtherSubtype(subtype);
    const slots = slotsForType('Other', subtype);
    if (slots === 0) {
      setRpWrestlers([]);
      return;
    }
    setRpWrestlers((p) => {
      const n = [...p];
      while (n.length < slots) n.push('');
      return n.slice(0, slots);
    });
  }

  function logDynamiteMatch() {
    const isCBR = dmType === 'Casino Battle Royale';
    if (isCBR) {
      if (!dmCBRWinner) return;
    } else {
      if (dmWrestlers.filter(Boolean).length < 2 || dmResult === null) return;
    }
    const wrestlers = isCBR ? [] : dmWrestlers;
    const effectiveType = dmType === 'Other' ? dmOtherSubtype : dmType;
    const winner = isCBR
      ? dmCBRWinner
      : dmResult === 'draw'
      ? 'Draw'
      : dmResult === 'teamA'
      ? [dmWrestlers[0], dmWrestlers[1]].filter(Boolean).join(' & ') || 'Team A'
      : dmResult === 'teamB'
      ? [dmWrestlers[2], dmWrestlers[3]].filter(Boolean).join(' & ') || 'Team B'
      : dmWrestlers[dmResult];
    if (!isCBR) applyToRecords(wrestlers, dmResult, effectiveType);
    else {
      const r = records[dmCBRWinner] || { w: 0, l: 0, d: 0 };
      setRecords((p) => ({ ...p, [dmCBRWinner]: { ...r, w: r.w + 1 } }));
    }
    if (dmContenderTitle && winner && winner !== 'Draw')
      applyContenderUpdate(dmContenderTitle, winner);
    if (dmTitle && winner && winner !== 'Draw') {
      applyTitleChange(dmTitle, winner, new Date().toLocaleDateString());
    }
    const displayType =
      dmType === 'Other' ? dmOtherName || dmOtherSubtype : dmType;
    setMatchLog((p) => [
      ...p,
      {
        id: Date.now(),
        show: 'Dynamite',
        showType: 'dynamite',
        wrestlers,
        winner,
        type: displayType,
        title: dmTitle,
        contenderTitle: dmContenderTitle,
        notes: dmNotes,
        stars: dmStars,
        date: new Date().toLocaleDateString(),
      },
    ]);
    const slots = slotsForType(dmType, dmOtherSubtype) || 2;
    setDmWrestlers(Array(slots).fill(''));
    setDmType('Singles');
    setDmTitle('');
    setDmContenderTitle('');
    setDmNotes('');
    setDmResult(null);
    setDmStars(0);
    setDmCBRWinner('');
    setDmOtherName('');
    setDmOtherSubtype('Singles');
  }
  function logRampageMatch() {
    const isCBR = rpType === 'Casino Battle Royale';
    if (isCBR) {
      if (!rpCBRWinner) return;
    } else {
      if (rpWrestlers.filter(Boolean).length < 2 || rpResult === null) return;
    }
    const wrestlers = isCBR ? [] : rpWrestlers;
    const effectiveType = rpType === 'Other' ? rpOtherSubtype : rpType;
    const winner = isCBR
      ? rpCBRWinner
      : rpResult === 'draw'
      ? 'Draw'
      : rpResult === 'teamA'
      ? [rpWrestlers[0], rpWrestlers[1]].filter(Boolean).join(' & ') || 'Team A'
      : rpResult === 'teamB'
      ? [rpWrestlers[2], rpWrestlers[3]].filter(Boolean).join(' & ') || 'Team B'
      : rpWrestlers[rpResult];
    if (!isCBR) applyToRecords(wrestlers, rpResult, effectiveType);
    else {
      const r = records[rpCBRWinner] || { w: 0, l: 0, d: 0 };
      setRecords((p) => ({ ...p, [rpCBRWinner]: { ...r, w: r.w + 1 } }));
    }
    if (rpContenderTitle && winner && winner !== 'Draw')
      applyContenderUpdate(rpContenderTitle, winner);
    if (rpTitle && winner && winner !== 'Draw') {
      applyTitleChange(rpTitle, winner, new Date().toLocaleDateString());
    }
    const displayType =
      rpType === 'Other' ? rpOtherName || rpOtherSubtype : rpType;
    setMatchLog((p) => [
      ...p,
      {
        id: Date.now(),
        show: 'Rampage',
        showType: 'rampage',
        wrestlers,
        winner,
        type: displayType,
        title: rpTitle,
        contenderTitle: rpContenderTitle,
        notes: rpNotes,
        stars: rpStars,
        date: new Date().toLocaleDateString(),
      },
    ]);
    const slots = slotsForType(rpType, rpOtherSubtype) || 2;
    setRpWrestlers(Array(slots).fill(''));
    setRpType('Singles');
    setRpTitle('');
    setRpContenderTitle('');
    setRpNotes('');
    setRpResult(null);
    setRpStars(0);
    setRpCBRWinner('');
    setRpOtherName('');
    setRpOtherSubtype('Singles');
  }
  function addToPpvCard() {
    const isCBR = ppvSlot.type === 'Casino Battle Royale';
    if (!isCBR && ppvSlot.wrestlers.filter(Boolean).length < 2) return;
    setPpvCard((p) => [
      ...p,
      { id: Date.now(), ...ppvSlot, result: null, cbrWinner: '' },
    ]);
    setPpvSlot({
      wrestlers: ['', ''],
      type: 'Singles',
      title: '',
      contenderTitle: '',
      stars: 0,
    });
  }
  function addSegmentToPpv() {
    if (!ppvSegWrestler) return;
    setPpvCard((p) => [
      ...p,
      {
        id: Date.now(),
        segment: true,
        segType: ppvSegType,
        wrestler: ppvSegWrestler,
        segName: ppvSegName,
        title: '',
        stars: 0,
        result: 'segment',
      },
    ]);
    setPpvSegWrestler('');
    setPpvSegName('');
    if (ppvSegType === 'return')
      setStatus((prev) => ({
        ...prev,
        [ppvSegWrestler]: {
          ...prev[ppvSegWrestler],
          injured: false,
          injuryNote: '',
        },
      }));
  }
  function setPpvItemResult(id, result) {
    setPpvCard((prev) => {
      const updated = prev.map((m) => (m.id === id ? { ...m, result } : m));

      // Auto-populate C2 final when a semi-final result is set
      const sf1 = updated.find((m) => m.notes === 'C2 Semi-Final 1');
      const sf2 = updated.find((m) => m.notes === 'C2 Semi-Final 2');
      const c2fin = updated.find(
        (m) => m.notes === 'Continental Championship Final'
      );
      if (c2fin) {
        const sf1Winner =
          sf1?.result != null && sf1.result !== 'draw'
            ? sf1.wrestlers[sf1.result]
            : null;
        const sf2Winner =
          sf2?.result != null && sf2.result !== 'draw'
            ? sf2.wrestlers[sf2.result]
            : null;
        return updated.map((m) => {
          if (m.notes === 'Continental Championship Final') {
            return {
              ...m,
              wrestlers: [sf1Winner || 'TBD', sf2Winner || 'TBD'],
            };
          }
          return m;
        });
      }

      // Auto-populate Owen final when both SFs resolve
      const changedMatch = updated.find((m) => m.id === id);
      if (changedMatch?.owenTab && changedMatch?.owenRound?.startsWith('sf')) {
        const tab = changedMatch.owenTab;
        const osf1 = updated.find(
          (m) => m.owenTab === tab && m.owenRound === 'sf1'
        );
        const osf2 = updated.find(
          (m) => m.owenTab === tab && m.owenRound === 'sf2'
        );
        const ofin = updated.find(
          (m) => m.owenTab === tab && m.owenRound === 'final'
        );
        if (ofin && osf1 && osf2) {
          const w1 =
            osf1.result != null && osf1.result !== 'draw'
              ? osf1.wrestlers[osf1.result]
              : null;
          const w2 =
            osf2.result != null && osf2.result !== 'draw'
              ? osf2.wrestlers[osf2.result]
              : null;
          return updated.map((m) => {
            if (m.owenTab === tab && m.owenRound === 'final') {
              return { ...m, wrestlers: [w1 || 'TBD', w2 || 'TBD'] };
            }
            return m;
          });
        }
      }

      return updated;
    });
  }
  function setPpvItemStars(id, stars) {
    setPpvCard((p) => p.map((m) => (m.id === id ? { ...m, stars } : m)));
  }
  function setPpvCBRWinner(id, winner) {
    setPpvCard((p) =>
      p.map((m) => (m.id === id ? { ...m, cbrWinner: winner, result: 0 } : m))
    );
  }
  function deleteMatchFromLog(id) {
    setMatchLog((p) => p.filter((m) => m.id !== id));
  }
  function deleteShowFromLog(show) {
    setMatchLog((p) => p.filter((m) => m.show !== show));
  }

  function lockInPpv() {
    if (
      !ppvName ||
      ppvCard.length === 0 ||
      ppvCard.some((m) => !m.segment && m.result === null)
    )
      return;
    const date = new Date().toLocaleDateString();
    ppvCard.forEach((m) => {
      if (m.segment) {
        if (m.segType === 'return')
          setStatus((prev) => ({
            ...prev,
            [m.wrestler]: {
              ...prev[m.wrestler],
              injured: false,
              injuryNote: '',
            },
          }));
        return;
      }
      const isCBR = m.type === 'Casino Battle Royale';
      const winner = isCBR
        ? m.cbrWinner
        : m.result === 'draw'
        ? 'Draw'
        : m.wrestlers[m.result];
      if (!isCBR) applyToRecords(m.wrestlers, m.result, m.type);
      else {
        const r = records[m.cbrWinner] || { w: 0, l: 0, d: 0 };
        setRecords((p) => ({ ...p, [m.cbrWinner]: { ...r, w: r.w + 1 } }));
      }
      if (m.contenderTitle && winner && winner !== 'Draw')
        applyContenderUpdate(m.contenderTitle, winner);
      // Apply title change when title is on the line
      if (m.title && winner && winner !== 'Draw') {
        applyTitleChange(m.title, winner, date);
      }
      // Owen final: auto-set #1 contender
      if (m.owenRound === 'final' && m.owenTab && winner && winner !== 'Draw') {
        const titleId = m.owenTab === 'mens' ? 'world' : 'womens';
        applyContenderUpdate(titleId, winner);
        // Mark Owen final as logged in bracket state
        const setFn = m.owenTab === 'mens' ? setOwenMens : setOwenWomens;
        setFn((p) => ({
          ...p,
          final: { ...p.final, logged: true, logged_winner: winner },
        }));
      }
      // Owen SFs: mark bracket SF as logged
      if (m.owenRound === 'sf1' && m.owenTab && winner && winner !== 'Draw') {
        const setFn = m.owenTab === 'mens' ? setOwenMens : setOwenWomens;
        setFn((p) => ({
          ...p,
          sf: p.sf.map((s, i) =>
            i === 0 ? { ...s, result: m.result, logged: true } : s
          ),
        }));
      }
      if (m.owenRound === 'sf2' && m.owenTab && winner && winner !== 'Draw') {
        const setFn = m.owenTab === 'mens' ? setOwenMens : setOwenWomens;
        setFn((p) => ({
          ...p,
          sf: p.sf.map((s, i) =>
            i === 1 ? { ...s, result: m.result, logged: true } : s
          ),
        }));
      }
      // C2 final: auto-change Continental title
      if (
        m.notes === 'Continental Championship Final' &&
        winner &&
        winner !== 'Draw'
      ) {
        applyTitleChange('continental', winner, date);
      }
    });
    setMatchLog((p) => [
      ...p,
      ...ppvCard.map((m) => {
        if (m.segment) return { ...m, show: ppvName, showType: 'ppv', date };
        const isCBR = m.type === 'Casino Battle Royale';
        const winner = isCBR
          ? m.cbrWinner
          : m.result === 'draw'
          ? 'Draw'
          : m.wrestlers[m.result];
        return { ...m, winner, show: ppvName, showType: 'ppv', date };
      }),
    ]);
    setPpvName('');
    setPpvCard([]);
  }

  function setMatchResult(league, i, r) {
    const set = league === 'blue' ? setBlueMatches : setGoldMatches;
    set((p) => p.map((m, j) => (j === i ? { ...m, result: r } : m)));
  }
  function setMatchStars(league, i, stars) {
    const set = league === 'blue' ? setBlueMatches : setGoldMatches;
    set((p) => p.map((m, j) => (j === i ? { ...m, stars } : m)));
  }
  function setMatchNotes(league, i, notes) {
    const set = league === 'blue' ? setBlueMatches : setGoldMatches;
    set((p) => p.map((m, j) => (j === i ? { ...m, notes } : m)));
  }
  function logC2Match(league, idx) {
    const lMatches = league === 'blue' ? blueMatches : goldMatches;
    const m = lMatches[idx];
    if (!m.result) return;
    const winner = m.result === 'w1' ? m.w1 : m.result === 'w2' ? m.w2 : null;
    const loser = m.result === 'w1' ? m.w2 : m.w1;
    if (m.result !== 'draw') {
      setRecords((prev) => {
        const next = { ...prev };
        const rw = next[winner] || { w: 0, l: 0, d: 0 };
        next[winner] = { ...rw, w: rw.w + 1 };
        const rl = next[loser] || { w: 0, l: 0, d: 0 };
        next[loser] = { ...rl, l: rl.l + 1 };
        return next;
      });
    } else {
      setRecords((prev) => {
        const next = { ...prev };
        const r1 = next[m.w1] || { w: 0, l: 0, d: 0 };
        next[m.w1] = { ...r1, d: r1.d + 1 };
        const r2 = next[m.w2] || { w: 0, l: 0, d: 0 };
        next[m.w2] = { ...r2, d: r2.d + 1 };
        return next;
      });
    }
    setMatchLog((p) => [
      ...p,
      {
        id: Date.now(),
        show: `Continental Classic (${
          league === 'blue' ? 'Blue' : 'Gold'
        } League)`,
        showType: 'c2',
        wrestlers: [m.w1, m.w2],
        winner: m.result === 'draw' ? 'Draw' : winner,
        type: 'Singles',
        title: '',
        contenderTitle: '',
        notes: m.notes || '',
        stars: m.stars || 0,
        date: new Date().toLocaleDateString(),
      },
    ]);
    const set = league === 'blue' ? setBlueMatches : setGoldMatches;
    set((p) => p.map((x, j) => (j === idx ? { ...x, logged: true } : x)));
  }

  function applyEditNames() {
    setLeagueNames({ blue: [...editNames.blue], gold: [...editNames.gold] });
    setBlueMatches(genMatches(editNames.blue));
    setGoldMatches(genMatches(editNames.gold));
    setSfResults([null, null]);
    setFinalResult(null);
    setEditMode(false);
  }
  function resetTournament() {
    setBlueMatches(genMatches(leagueNames.blue));
    setGoldMatches(genMatches(leagueNames.gold));
    setSfResults([null, null]);
    setFinalResult(null);
    setC2FinalStars(0);
    setC2FinalNotes('');
  }

  function setOwenQFResult(idx, result) {
    setOwen((p) => ({
      ...p,
      qf: p.qf.map((m, i) => (i === idx ? { ...m, result } : m)),
      sf: p.sf.map((s) => ({ ...s, result: null })),
      final: { ...p.final, result: null },
    }));
  }
  function setOwenQFField(idx, field, val) {
    setOwen((p) => ({
      ...p,
      qf: p.qf.map((m, i) => (i === idx ? { ...m, [field]: val } : m)),
    }));
  }
  function setOwenQFWrestler(idx, field, val) {
    setOwen((p) => ({
      ...p,
      qf: p.qf.map((m, i) =>
        i === idx ? { ...m, [field]: val, result: null } : m
      ),
      sf: p.sf.map((s) => ({ ...s, result: null })),
      final: { ...p.final, result: null },
    }));
  }
  function setOwenSFResult(idx, result) {
    setOwen((p) => ({
      ...p,
      sf: p.sf.map((s, i) => (i === idx ? { ...s, result } : s)),
      final: { ...p.final, result: null },
    }));
  }
  function setOwenSFField(idx, field, val) {
    setOwen((p) => ({
      ...p,
      sf: p.sf.map((s, i) => (i === idx ? { ...s, [field]: val } : s)),
    }));
  }
  function setOwenFinalResult(result) {
    setOwen((p) => ({ ...p, final: { ...p.final, result } }));
  }
  function setOwenFinalField(field, val) {
    setOwen((p) => ({ ...p, final: { ...p.final, [field]: val } }));
  }
  function resetOwen() {
    setOwen(() => emptyBracket());
  }

  function logOwenMatch(tabName, roundLabel, w1, w2, result, stars, notes) {
    if (!w1 || !w2 || !result) return;
    const winner = result === 'w1' ? w1 : w2;
    const loser = result === 'w1' ? w2 : w1;
    setRecords((prev) => {
      const next = { ...prev };
      const rw = next[winner] || { w: 0, l: 0, d: 0 };
      next[winner] = { ...rw, w: rw.w + 1 };
      const rl = next[loser] || { w: 0, l: 0, d: 0 };
      next[loser] = { ...rl, l: rl.l + 1 };
      return next;
    });
    setMatchLog((p) => [
      ...p,
      {
        id: Date.now(),
        show: `Owen Hart Cup (${tabName === 'mens' ? "Men's" : "Women's"})`,
        showType: 'owen',
        wrestlers: [w1, w2],
        winner,
        type: 'Singles',
        title: '',
        contenderTitle: '',
        notes: `${roundLabel}${notes ? ` — ${notes}` : ''}`,
        stars,
        date: new Date().toLocaleDateString(),
      },
    ]);
  }

  function saveStable() {
    const filled = stableForm.members.filter(Boolean);
    if (!stableForm.name.trim() || filled.length < 2) return;
    const type = filled.length === 2 ? 'Tag Team' : 'Stable';
    if (editingStable !== null) {
      setStables((p) =>
        p.map((s) =>
          s.id === editingStable
            ? { ...s, name: stableForm.name, members: stableForm.members, type }
            : s
        )
      );
      setEditingStable(null);
    } else {
      setStables((p) => [
        ...p,
        {
          id: `c-${Date.now()}`,
          name: stableForm.name,
          members: stableForm.members,
          type,
        },
      ]);
    }
    setStableForm({ name: '', members: ['', ''] });
    setCreateStableOpen(false);
  }
  function deleteStable(id) {
    setStables((p) => p.filter((s) => s.id !== id));
    if (expandStable === id) setExpandStable(null);
    if (editingStable === id) {
      setEditingStable(null);
      setStableForm({ name: '', members: ['', ''] });
    }
  }
  function startEditStable(stable) {
    setEditingStable(stable.id);
    setStableForm({ name: stable.name, members: [...stable.members] });
    setExpandStable(null);
  }

  // ─────────────────────────────────────────────────────────────────────────
  // LOCALSTORAGE SAVE / LOAD
  // ─────────────────────────────────────────────────────────────────────────

  function buildSaveData() {
    return {
      roster,
      records,
      status,
      champs,
      titleHistory,
      contenders,
      matchLog,
      stables,
      scrapbook,
      owenMens,
      owenWomens,
      leagueNames,
      blueMatches,
      goldMatches,
      sfResults,
      finalResult,
      customTitles,
      customPPVs,
      deletedDefaultTitles: [...deletedDefaultTitles],
      deletedDefaultPPVs: [...deletedDefaultPPVs],
      c2PPV,
      owenPPV,
    };
  }

  function applyLoadedData(d) {
    if (d.roster) setRoster(d.roster);
    if (d.records) setRecords(d.records);
    if (d.status) setStatus(d.status);
    if (d.champs) setChamps(d.champs);
    if (d.titleHistory) setTitleHistory(d.titleHistory);
    if (d.contenders) setContenders(d.contenders);
    if (d.matchLog) setMatchLog(d.matchLog);
    if (d.stables) setStables(d.stables);
    if (d.scrapbook !== undefined) setScrapbook(d.scrapbook);
    if (d.customTitles) setCustomTitles(d.customTitles);
    if (d.customPPVs) setCustomPPVs(d.customPPVs);
    if (d.owenMens) setOwenMens(d.owenMens);
    if (d.owenWomens) setOwenWomens(d.owenWomens);
    if (d.leagueNames) setLeagueNames(d.leagueNames);
    if (d.blueMatches) setBlueMatches(d.blueMatches);
    if (d.goldMatches) setGoldMatches(d.goldMatches);
    if (d.sfResults) setSfResults(d.sfResults);
    if (d.finalResult !== undefined) setFinalResult(d.finalResult);
    if (d.deletedDefaultTitles)
      setDeletedDefaultTitles(new Set(d.deletedDefaultTitles));
    if (d.deletedDefaultPPVs)
      setDeletedDefaultPPVs(new Set(d.deletedDefaultPPVs));
    if (d.c2PPV) setC2PPV(d.c2PPV);
    if (d.owenPPV) setOwenPPV(d.owenPPV);
  }

  // Load on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(SAVE_KEY);
      if (saved) applyLoadedData(JSON.parse(saved));
    } catch (e) {}
    setStorageReady(true);
  }, []);

  // Auto-save (debounced)
  useEffect(() => {
    if (!storageReady) return;
    setSaveStatus('saving');
    const timer = setTimeout(() => {
      try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(buildSaveData()));
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus(''), 2000);
      } catch (e) {
        setSaveStatus('');
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [
    storageReady,
    roster,
    records,
    status,
    champs,
    titleHistory,
    contenders,
    matchLog,
    stables,
    scrapbook,
    owenMens,
    owenWomens,
    leagueNames,
    blueMatches,
    goldMatches,
    sfResults,
    finalResult,
    customTitles,
    customPPVs,
    deletedDefaultTitles,
    deletedDefaultPPVs,
    c2PPV,
    owenPPV,
  ]);

  async function doExport() {
    const compressed = JSON.stringify(buildSaveData())
      .replace(/"gender"/g, '"g"')
      .replace(/"name"/g, '"n"')
      .replace(/"members"/g, '"mb"')
      .replace(/"wrestlers"/g, '"ws"')
      .replace(/"winner"/g, '"wi"')
      .replace(/"result"/g, '"r"')
      .replace(/"showType"/g, '"st"')
      .replace(/"stars"/g, '"sr"')
      .replace(/"notes"/g, '"nt"')
      .replace(/"title"/g, '"tl"')
      .replace(/"contenderTitle"/g, '"ct"')
      .replace(/"holder"/g, '"h"')
      .replace(/"injured"/g, '"inj"')
      .replace(/"injuryNote"/g, '"in"')
      .replace(/"hotCold"/g, '"hc"');
    setExportText(compressed);
    setTimeout(() => {
      exportTextRef.current?.select();
    }, 50);
  }
  function doImport() {
    try {
      const raw = importText
        .replace(/"g"/g, '"gender"')
        .replace(/"n"/g, '"name"')
        .replace(/"mb"/g, '"members"')
        .replace(/"ws"/g, '"wrestlers"')
        .replace(/"wi"/g, '"winner"')
        .replace(/"r"/g, '"result"')
        .replace(/"st"/g, '"showType"')
        .replace(/"sr"/g, '"stars"')
        .replace(/"nt"/g, '"notes"')
        .replace(/"tl"/g, '"title"')
        .replace(/"ct"/g, '"contenderTitle"')
        .replace(/"h"/g, '"holder"')
        .replace(/"inj"/g, '"injured"')
        .replace(/"in"/g, '"injuryNote"')
        .replace(/"hc"/g, '"hotCold"');
      applyLoadedData(JSON.parse(raw));
      setImportStatus('✓ Imported successfully');
      setTimeout(() => setImportStatus(''), 3000);
    } catch (e) {
      setImportStatus('✗ Invalid data');
    }
  }
  function hardReset() {
    localStorage.removeItem(SAVE_KEY);
    window.location.reload();
  }

  // ─────────────────────────────────────────────────────────────────────────
  // SHARED PROPS
  // ─────────────────────────────────────────────────────────────────────────

  const PP = { roster, status, champs, matchLog, contenders, stables };

  // ─────────────────────────────────────────────────────────────────────────
  // RENDER
  // ─────────────────────────────────────────────────────────────────────────

  return (
    <div
      style={{
        fontFamily: "'Barlow Condensed',sans-serif",
        background: '#060810',
        minHeight: '100vh',
        color: '#fff',
      }}
    >
      <style>{css}</style>

      {/* Log modal */}
      {logModal && (
        <div className="overlay" onClick={() => setLogModal(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div
              style={{
                fontSize: 14,
                fontWeight: 900,
                marginBottom: 14,
                color: '#fff',
              }}
            >
              {logModal}
            </div>
            <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
              {[
                ['W', 'win', '#1a3a1a', '#66cc88'],
                ['L', 'loss', '#3a1a1a', '#cc5555'],
                ['D', 'draw', '#2a2200', '#ccaa44'],
              ].map(([label, type, bg, col]) => (
                <button
                  key={type}
                  className="btn"
                  onClick={() => {
                    setRecords((p) => {
                      const r = p[logModal] || { w: 0, l: 0, d: 0 };
                      return {
                        ...p,
                        [logModal]: {
                          ...r,
                          [type === 'win' ? 'w' : type === 'loss' ? 'l' : 'd']:
                            r[
                              type === 'win' ? 'w' : type === 'loss' ? 'l' : 'd'
                            ] + 1,
                        },
                      };
                    });
                    setLogModal(null);
                  }}
                  style={{
                    flex: 1,
                    background: bg,
                    color: col,
                    border: `1px solid ${col}44`,
                    fontSize: 14,
                    padding: '10px',
                    fontWeight: 900,
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
            <button
              className="btn"
              onClick={() => setLogModal(null)}
              style={{
                width: '100%',
                background: '#1a1a2e',
                color: '#555',
                border: '1px solid #252535',
                fontSize: 11,
                padding: '8px',
              }}
            >
              CANCEL
            </button>
          </div>
        </div>
      )}

      {/* Header */}
      <div
        style={{
          background: '#060810',
          borderBottom: '1px solid #1a1a2e',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{ maxWidth: 900, margin: '0 auto', padding: '10px 14px 0' }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 8,
            }}
          >
            <div
              style={{
                fontSize: 18,
                fontWeight: 900,
                letterSpacing: 3,
                color: '#f0b400',
              }}
            >
              AEW
              <span style={{ color: '#fff', fontWeight: 400 }}> TRACKER</span>
            </div>
            <div
              style={{
                fontSize: 10,
                color:
                  saveStatus === 'saving'
                    ? '#555'
                    : saveStatus === 'saved'
                    ? '#55cc88'
                    : 'transparent',
                letterSpacing: 1,
                transition: 'color 0.3s',
              }}
            >
              {saveStatus === 'saving'
                ? 'SAVING...'
                : saveStatus === 'saved'
                ? '✓ SAVED'
                : '·'}
            </div>
          </div>
          <div className="nav-wrap">
            <div className="nav-tabs">
              {navItems.map(([id, label]) => (
                <button
                  key={id}
                  className="btn"
                  onClick={() => setPage(id)}
                  style={{
                    background: 'transparent',
                    color: page === id ? '#fff' : '#444',
                    borderBottom:
                      page === id
                        ? '2px solid #f0b400'
                        : '2px solid transparent',
                    borderTop: 'none',
                    borderLeft: 'none',
                    borderRight: 'none',
                    fontSize: 11,
                    letterSpacing: 1,
                    padding: '7px 11px 9px',
                    whiteSpace: 'nowrap',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                  }}
                >
                  {id === 'titles' ? (
                    <>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          opacity: page === id ? 1 : 0.5,
                        }}
                      >
                        <BeltIcon id="world" size={14} />
                      </span>{' '}
                      TITLES
                    </>
                  ) : (
                    label
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        style={{ maxWidth: 900, margin: '0 auto', padding: '16px 14px 60px' }}
      >
        {page === 'roster' && (
          <RosterPage
            filteredRoster={filteredRoster}
            records={records}
            status={status}
            getHotCold={getHotCold}
            getChampionBelts={getChampionBelts}
            getContenderBelts={getContenderBelts}
            setLogModal={setLogModal}
            expandStatus={expandStatus}
            setExpandStatus={setExpandStatus}
            confirmDelete={confirmDelete}
            setConfirmDelete={setConfirmDelete}
            deleteWrestler={deleteWrestler}
            resetRecord={resetRecord}
            setHotColdOverride={setHotColdOverride}
            toggleInjured={toggleInjured}
            setInjuryNote={setInjuryNote}
            addWrestlerOpen={addWrestlerOpen}
            setAddWrestlerOpen={setAddWrestlerOpen}
            newWName={newWName}
            setNewWName={setNewWName}
            newWGender={newWGender}
            setNewWGender={setNewWGender}
            addWrestler={addWrestler}
            rosterSearch={rosterSearch}
            setRosterSearch={setRosterSearch}
            rosterSort={rosterSort}
            setRosterSort={setRosterSort}
            rosterFilter={rosterFilter}
            setRosterFilter={setRosterFilter}
          />
        )}

        {page === 'matches' && (
          <MatchesPage
            matchTab={matchTab}
            setMatchTab={setMatchTab}
            dmType={dmType}
            handleDmTypeChange={handleDmTypeChange}
            dmWrestlers={dmWrestlers}
            setDmWrestlers={setDmWrestlers}
            dmCBRWinner={dmCBRWinner}
            setDmCBRWinner={setDmCBRWinner}
            dmTitle={dmTitle}
            setDmTitle={setDmTitle}
            dmContenderTitle={dmContenderTitle}
            setDmContenderTitle={setDmContenderTitle}
            dmNotes={dmNotes}
            setDmNotes={setDmNotes}
            dmStars={dmStars}
            setDmStars={setDmStars}
            dmResult={dmResult}
            setDmResult={setDmResult}
            logDynamiteMatch={logDynamiteMatch}
            dmOtherName={dmOtherName}
            setDmOtherName={setDmOtherName}
            dmOtherSubtype={dmOtherSubtype}
            setDmOtherSubtype={updateDmOtherSubtype}
            rpType={rpType}
            handleRpTypeChange={handleRpTypeChange}
            rpWrestlers={rpWrestlers}
            setRpWrestlers={setRpWrestlers}
            rpCBRWinner={rpCBRWinner}
            setRpCBRWinner={setRpCBRWinner}
            rpTitle={rpTitle}
            setRpTitle={setRpTitle}
            rpContenderTitle={rpContenderTitle}
            setRpContenderTitle={setRpContenderTitle}
            rpNotes={rpNotes}
            setRpNotes={setRpNotes}
            rpStars={rpStars}
            setRpStars={setRpStars}
            rpResult={rpResult}
            setRpResult={setRpResult}
            logRampageMatch={logRampageMatch}
            rpOtherName={rpOtherName}
            setRpOtherName={setRpOtherName}
            rpOtherSubtype={rpOtherSubtype}
            setRpOtherSubtype={updateRpOtherSubtype}
            ppvName={ppvName}
            setPpvName={setPpvName}
            ppvCard={ppvCard}
            setPpvCard={setPpvCard}
            allPPVs={allPPVs}
            customPPVs={customPPVs}
            confirmDeletePPV={confirmDeletePPV}
            setConfirmDeletePPV={setConfirmDeletePPV}
            deleteCustomPPV={deleteCustomPPV}
            setDeletedDefaultPPVs={setDeletedDefaultPPVs}
            createPPVOpen={createPPVOpen}
            setCreatePPVOpen={setCreatePPVOpen}
            newPPVName={newPPVName}
            setNewPPVName={setNewPPVName}
            addCustomPPV={addCustomPPV}
            ppvSlot={ppvSlot}
            setPpvSlot={setPpvSlot}
            slotsForType={slotsForType}
            addToPpvCard={addToPpvCard}
            ppvSegType={ppvSegType}
            setPpvSegType={setPpvSegType}
            ppvSegWrestler={ppvSegWrestler}
            setPpvSegWrestler={setPpvSegWrestler}
            ppvSegName={ppvSegName}
            setPpvSegName={setPpvSegName}
            addSegmentToPpv={addSegmentToPpv}
            setPpvItemResult={setPpvItemResult}
            setPpvItemStars={setPpvItemStars}
            setPpvCBRWinner={setPpvCBRWinner}
            lockInPpv={lockInPpv}
            histFilter={histFilter}
            setHistFilter={setHistFilter}
            filteredShows={filteredShows}
            grouped={grouped}
            expandShow={expandShow}
            setExpandShow={setExpandShow}
            deleteShowFromLog={deleteShowFromLog}
            deleteMatchFromLog={deleteMatchFromLog}
            matchLog={matchLog}
            allTitles={allTitles}
            champs={champs}
            PP={PP}
          />
        )}

        {page === 'titles' && (
          <TitlesPage
            allTitles={allTitles}
            champs={champs}
            titleHistory={titleHistory}
            contenders={contenders}
            setContenders={setContenders}
            createTitleOpen={createTitleOpen}
            setCreateTitleOpen={setCreateTitleOpen}
            newTitleName={newTitleName}
            setNewTitleName={setNewTitleName}
            newTitleType={newTitleType}
            setNewTitleType={setNewTitleType}
            newTitleColor={newTitleColor}
            setNewTitleColor={setNewTitleColor}
            addCustomTitle={addCustomTitle}
            editingTitle={editingTitle}
            setEditingTitle={setEditingTitle}
            newChamp={newChamp}
            setNewChamp={setNewChamp}
            newChamp2={newChamp2}
            setNewChamp2={setNewChamp2}
            newSince={newSince}
            setNewSince={setNewSince}
            changeChampion={changeChampion}
            editingContender={editingContender}
            setEditingContender={setEditingContender}
            confirmDeleteTitle={confirmDeleteTitle}
            setConfirmDeleteTitle={setConfirmDeleteTitle}
            deleteAnyTitle={deleteAnyTitle}
            expandTitleHistory={expandTitleHistory}
            setExpandTitleHistory={setExpandTitleHistory}
            PP={PP}
          />
        )}

        {page === 'stables' && (
          <StablesPage
            filteredStables={filteredStables}
            stableFilter={stableFilter}
            setStableFilter={setStableFilter}
            expandStable={expandStable}
            setExpandStable={setExpandStable}
            editingStable={editingStable}
            setEditingStable={setEditingStable}
            createStableOpen={createStableOpen}
            setCreateStableOpen={setCreateStableOpen}
            stableForm={stableForm}
            setStableForm={setStableForm}
            saveStable={saveStable}
            startEditStable={startEditStable}
            deleteStable={deleteStable}
            records={records}
            status={status}
            getHotCold={getHotCold}
            getChampionBelts={getChampionBelts}
            getContenderBelts={getContenderBelts}
            PP={PP}
          />
        )}

        {page === 'owen' && (
          <OwenPage
            owenTab={owenTab}
            setOwenTab={setOwenTab}
            getOwen={getOwen}
            resetOwen={resetOwen}
            setOwenQFWrestler={setOwenQFWrestler}
            setOwenQFResult={setOwenQFResult}
            setOwenQFField={setOwenQFField}
            setOwenSFResult={setOwenSFResult}
            setOwenSFField={setOwenSFField}
            setOwenFinalResult={setOwenFinalResult}
            setOwenFinalField={setOwenFinalField}
            logOwenMatch={logOwenMatch}
            owenPPV={owenPPV}
            setOwenPPV={setOwenPPV}
            allPPVs={allPPVs}
            setPpvName={setPpvName}
            setPpvCard={setPpvCard}
            setPage={setPage}
            setMatchTab={setMatchTab}
            getSFWinner={getSFWinner}
            getQFWinner={getQFWinner}
            PP={PP}
          />
        )}

        {page === 'tournament' && (
          <TournamentPage
            leagueTab={leagueTab}
            setLeagueTab={setLeagueTab}
            editMode={editMode}
            setEditMode={setEditMode}
            editNames={editNames}
            setEditNames={setEditNames}
            leagueNames={leagueNames}
            applyEditNames={applyEditNames}
            blueMatches={blueMatches}
            goldMatches={goldMatches}
            blueS={blueS}
            goldS={goldS}
            sfResults={sfResults}
            setSfResults={setSfResults}
            finalResult={finalResult}
            setFinalResult={setFinalResult}
            c2FinalStars={c2FinalStars}
            setC2FinalStars={setC2FinalStars}
            c2FinalNotes={c2FinalNotes}
            setC2FinalNotes={setC2FinalNotes}
            c2PPV={c2PPV}
            setC2PPV={setC2PPV}
            allPPVs={allPPVs}
            setPpvName={setPpvName}
            setPpvCard={setPpvCard}
            setPage={setPage}
            setMatchTab={setMatchTab}
            semis={semis}
            tournamentChamp={tournamentChamp}
            setMatchResult={setMatchResult}
            setMatchStars={setMatchStars}
            setMatchNotes={setMatchNotes}
            logC2Match={logC2Match}
            resetTournament={resetTournament}
            PP={PP}
          />
        )}

        {page === 'scrapbook' && (
          <ScrapbookPage scrapbook={scrapbook} setScrapbook={setScrapbook} />
        )}

        {page === 'data' && (
          <DataPage
            exportText={exportText}
            exportTextRef={exportTextRef}
            doExport={doExport}
            importText={importText}
            setImportText={setImportText}
            importStatus={importStatus}
            doImport={doImport}
            confirmReset={confirmReset}
            setConfirmReset={setConfirmReset}
            hardReset={hardReset}
          />
        )}
      </div>
    </div>
  );
}
