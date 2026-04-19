import { WrestlerPicker, StarRating, NotesInput } from '../components';
import { LC } from '../constants';

export default function TournamentPage({
  leagueTab,
  setLeagueTab,
  editMode,
  setEditMode,
  editNames,
  setEditNames,
  leagueNames,
  applyEditNames,
  blueMatches,
  goldMatches,
  blueS,
  goldS,
  sfResults,
  setSfResults,
  finalResult,
  setFinalResult,
  c2FinalStars,
  setC2FinalStars,
  c2FinalNotes,
  setC2FinalNotes,
  c2PPV,
  setC2PPV,
  allPPVs,
  setPpvName,
  setPpvCard,
  setPage,
  setMatchTab,
  semis,
  tournamentChamp,
  setMatchResult,
  setMatchStars,
  setMatchNotes,
  logC2Match,
  resetTournament,
  PP,
}) {
  return (
    <div className="fi">
      <div
        style={{
          display: 'flex',
          gap: 6,
          marginBottom: 14,
          flexWrap: 'wrap',
          alignItems: 'center',
        }}
      >
        {['blue', 'gold', 'finals'].map((t) => (
          <button
            key={t}
            className="btn"
            onClick={() => setLeagueTab(t)}
            style={{
              background:
                leagueTab === t
                  ? t === 'finals'
                    ? '#1a1a2e'
                    : LC[t].bg
                  : '#0d0f1a',
              color:
                leagueTab === t
                  ? t === 'finals'
                    ? '#f0b400'
                    : LC[t].text
                  : '#444',
              border: `1px solid ${
                leagueTab === t
                  ? t === 'finals'
                    ? '#f0b40033'
                    : LC[t].accent + '44'
                  : '#1a1a2e'
              }`,
              fontSize: 11,
              padding: '6px 13px',
            }}
          >
            {t === 'finals' ? '🏆 WORLDS END' : t.toUpperCase() + ' LEAGUE'}
          </button>
        ))}
        {/* Prominent Pick Combatants button */}
        <button
          className="btn"
          onClick={() => {
            setEditMode(!editMode);
            setEditNames({
              blue: [...leagueNames.blue],
              gold: [...leagueNames.gold],
            });
          }}
          style={{
            marginLeft: 'auto',
            background: editMode ? '#3a1a1a' : '#1e3a7a',
            color: editMode ? '#ff8888' : '#7eb8ff',
            border: `1px solid ${editMode ? '#ff444433' : '#1e6bff55'}`,
            fontSize: 10,
            padding: '7px 12px',
            fontWeight: 900,
            letterSpacing: 1,
          }}
        >
          {editMode ? '✕ CANCEL' : '👥 PICK COMBATANTS'}
        </button>
        <button
          className="btn"
          onClick={resetTournament}
          style={{
            background: '#1a0a0a',
            color: '#ff5555',
            border: '1px solid #3a1a1a',
            fontSize: 10,
            padding: '7px 10px',
          }}
        >
          ↺ RESET
        </button>
      </div>

      {editMode && (
        <div
          style={{
            background: '#0d0f1a',
            border: '1px solid #1e6bff33',
            borderRadius: 8,
            padding: 14,
            marginBottom: 14,
          }}
        >
          <div
            style={{
              fontSize: 10,
              letterSpacing: 2,
              color: '#7eb8ff',
              marginBottom: 10,
            }}
          >
            SELECT LEAGUE PARTICIPANTS
          </div>
          <div
            style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}
          >
            {['blue', 'gold'].map((lg) => (
              <div key={lg}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    color: LC[lg].text,
                    letterSpacing: 2,
                    marginBottom: 7,
                  }}
                >
                  {lg.toUpperCase()} LEAGUE
                </div>
                {editNames[lg].map((n, i) => (
                  <WrestlerPicker
                    key={i}
                    label={null}
                    value={n}
                    onSelect={(v) =>
                      setEditNames((p) => ({
                        ...p,
                        [lg]: p[lg].map((x, j) => (j === i ? v : x)),
                      }))
                    }
                    accentColor={LC[lg].accent}
                    {...PP}
                  />
                ))}
              </div>
            ))}
          </div>
          <button
            className="btn"
            onClick={applyEditNames}
            style={{
              marginTop: 10,
              background: '#1a3a1a',
              color: '#55ff88',
              border: 'none',
              fontSize: 11,
              padding: '8px 16px',
              fontWeight: 900,
            }}
          >
            ✓ APPLY & RESET MATCHES
          </button>
        </div>
      )}

      {(leagueTab === 'blue' || leagueTab === 'gold') &&
        (() => {
          const c = LC[leagueTab];
          const lMatches = leagueTab === 'blue' ? blueMatches : goldMatches;
          const stand = leagueTab === 'blue' ? blueS : goldS;
          return (
            <>
              <div style={{ marginBottom: 20 }}>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: 3,
                    color: c.text,
                    marginBottom: 7,
                    opacity: 0.6,
                  }}
                >
                  STANDINGS
                </div>
                <div
                  style={{
                    background: c.bg,
                    border: `1px solid ${c.accent}33`,
                    borderRadius: 7,
                    overflow: 'hidden',
                  }}
                >
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '20px 1fr 28px 28px 28px 28px 40px',
                      padding: '7px 12px',
                      borderBottom: `1px solid ${c.accent}22`,
                      fontSize: 9,
                      letterSpacing: 2,
                      color: '#333',
                    }}
                  >
                    <span>#</span>
                    <span>WRESTLER</span>
                    <span style={{ textAlign: 'center' }}>P</span>
                    <span style={{ textAlign: 'center' }}>W</span>
                    <span style={{ textAlign: 'center' }}>D</span>
                    <span style={{ textAlign: 'center' }}>L</span>
                    <span style={{ textAlign: 'center' }}>PTS</span>
                  </div>
                  {stand.map((s, i) => (
                    <div
                      key={s.name}
                      style={{
                        display: 'grid',
                        gridTemplateColumns:
                          '20px 1fr 28px 28px 28px 28px 40px',
                        padding: '9px 12px',
                        borderBottom:
                          i < stand.length - 1
                            ? `1px solid ${c.accent}11`
                            : 'none',
                        background: i < 2 ? `${c.accent}08` : 'transparent',
                        alignItems: 'center',
                      }}
                    >
                      <span
                        style={{
                          fontSize: 10,
                          color: i < 2 ? c.text : '#333',
                          fontWeight: 700,
                        }}
                      >
                        {i + 1}
                      </span>
                      <span
                        style={{
                          fontSize: 13,
                          fontWeight: 700,
                          color: i < 2 ? c.text : '#666',
                        }}
                      >
                        {i < 2 && (
                          <span style={{ color: c.accent, marginRight: 3 }}>
                            ▶
                          </span>
                        )}
                        {s.name}
                        {i < 2 && (
                          <span
                            style={{
                              fontSize: 8,
                              marginLeft: 4,
                              background: c.badge,
                              color: c.text,
                              padding: '1px 3px',
                              borderRadius: 2,
                            }}
                          >
                            Q
                          </span>
                        )}
                      </span>
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: 12,
                          color: '#444',
                        }}
                      >
                        {s.p}
                      </span>
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: 12,
                          color: '#66cc88',
                        }}
                      >
                        {s.w}
                      </span>
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: 12,
                          color: '#ccaa44',
                        }}
                      >
                        {s.d}
                      </span>
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: 12,
                          color: '#cc5555',
                        }}
                      >
                        {s.l}
                      </span>
                      <span
                        style={{
                          textAlign: 'center',
                          fontSize: 16,
                          fontWeight: 900,
                          color: c.text,
                        }}
                      >
                        {s.pts}
                      </span>
                    </div>
                  ))}
                </div>
                <div style={{ fontSize: 9, color: '#222', marginTop: 4 }}>
                  WIN=3 · DRAW=1 · LOSS=0 · H2H TIEBREAKER
                </div>
              </div>
              <div>
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: 3,
                    color: c.text,
                    marginBottom: 7,
                    opacity: 0.6,
                  }}
                >
                  MATCHES
                </div>
                {lMatches.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      background: m.result ? `${c.accent}07` : '#0d0f1a',
                      border: `1px solid ${
                        m.logged
                          ? c.accent + '55'
                          : m.result
                          ? c.accent + '2a'
                          : '#1a1a2e'
                      }`,
                      borderRadius: 5,
                      padding: '9px 11px',
                      marginBottom: 4,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 5,
                        flexWrap: 'wrap',
                        marginBottom: m.result ? 6 : 0,
                      }}
                    >
                      <span
                        style={{
                          flex: 1,
                          fontSize: 13,
                          fontWeight: 700,
                          color:
                            m.result === 'w1'
                              ? '#fff'
                              : m.result
                              ? '#3a3a4a'
                              : '#888',
                          textAlign: 'right',
                          minWidth: 60,
                        }}
                      >
                        {m.result === 'w1' && '⭐ '}
                        {m.w1}
                      </span>
                      <div style={{ display: 'flex', gap: 3 }}>
                        {[
                          ['w1', 'WIN'],
                          ['draw', 'DRW'],
                          ['w2', 'WIN'],
                        ].map(([v, l]) => (
                          <button
                            key={v}
                            className="btn"
                            onClick={() =>
                              setMatchResult(
                                leagueTab,
                                i,
                                m.result === v ? null : v
                              )
                            }
                            style={{
                              background:
                                m.result === v
                                  ? v === 'draw'
                                    ? '#665500'
                                    : c.accent
                                  : '#1a1a2e',
                              color:
                                m.result === v
                                  ? v === 'draw'
                                    ? '#ffcc00'
                                    : '#fff'
                                  : '#444',
                              fontSize: 10,
                              padding: '4px 7px',
                            }}
                          >
                            {l}
                          </button>
                        ))}
                      </div>
                      <span
                        style={{
                          flex: 1,
                          fontSize: 13,
                          fontWeight: 700,
                          color:
                            m.result === 'w2'
                              ? '#fff'
                              : m.result
                              ? '#3a3a4a'
                              : '#888',
                          minWidth: 60,
                        }}
                      >
                        {m.result === 'w2' && '⭐ '}
                        {m.w2}
                      </span>
                    </div>
                    {m.result && (
                      <div style={{ marginTop: 4 }}>
                        <StarRating
                          value={m.stars || 0}
                          onChange={(s) => setMatchStars(leagueTab, i, s)}
                        />
                        <NotesInput
                          value={m.notes || ''}
                          onChange={(n) => setMatchNotes(leagueTab, i, n)}
                        />
                        <button
                          className="btn"
                          onClick={() => logC2Match(leagueTab, i)}
                          style={{
                            width: '100%',
                            marginTop: 5,
                            background: m.logged ? '#1a2a1a' : c.accent,
                            color: m.logged ? '#55cc88' : '#fff',
                            border: 'none',
                            fontSize: 10,
                            padding: '6px',
                            fontWeight: 900,
                          }}
                        >
                          {m.logged ? '✓ LOGGED' : 'LOG MATCH'}
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </>
          );
        })()}

      {leagueTab === 'finals' && (
        <div>
          {!semis && (
            <div
              style={{
                color: '#333',
                textAlign: 'center',
                padding: '40px 0',
                fontSize: 13,
              }}
            >
              Complete all league matches to unlock Worlds End
            </div>
          )}
          {semis && (
            <>
              <div style={{ marginBottom: 18 }}>
                {/* PPV button for semi-finals */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                    marginBottom: 14,
                    background: '#0d0f1a',
                    border: '1px solid #cd7f3244',
                    borderRadius: 7,
                    padding: '11px 13px',
                  }}
                >
                  <span
                    style={{
                      fontSize: 10,
                      color: '#666',
                      letterSpacing: 1,
                      flexShrink: 0,
                    }}
                  >
                    HOST PPV
                  </span>
                  <select
                    className="inp"
                    style={{ flex: 1, fontSize: 11, padding: '5px 8px' }}
                    value={c2PPV}
                    onChange={(e) => setC2PPV(e.target.value)}
                  >
                    {allPPVs.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                  <button
                    className="btn"
                    onClick={() => {
                      const ppv = c2PPV || allPPVs[0];
                      const sf1 = {
                        id: Date.now() + 1,
                        wrestlers: [semis[0].w1, semis[0].w2],
                        type: 'Singles',
                        title: '',
                        contenderTitle: '',
                        notes: 'C2 Semi-Final 1',
                        stars: 0,
                        result: null,
                        cbrWinner: '',
                      };
                      const sf2 = {
                        id: Date.now() + 2,
                        wrestlers: [semis[1].w1, semis[1].w2],
                        type: 'Singles',
                        title: '',
                        contenderTitle: '',
                        notes: 'C2 Semi-Final 2',
                        stars: 0,
                        result: null,
                        cbrWinner: '',
                      };
                      const fin = {
                        id: Date.now() + 3,
                        wrestlers: ['TBD', 'TBD'],
                        type: 'Singles',
                        title: 'continental',
                        contenderTitle: '',
                        notes: 'Continental Championship Final',
                        stars: 0,
                        result: null,
                        cbrWinner: '',
                      };
                      setPpvName(ppv);
                      setPpvCard([sf1, sf2, fin]);
                      setPage('matches');
                      setMatchTab('ppv');
                    }}
                    style={{
                      background: '#cd7f32',
                      color: '#000',
                      border: 'none',
                      fontSize: 10,
                      padding: '8px 14px',
                      fontWeight: 900,
                      flexShrink: 0,
                      letterSpacing: 1,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    📋 SEND TO PPV CARD
                  </button>
                </div>

                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: 3,
                    color: '#666',
                    marginBottom: 10,
                  }}
                >
                  SEMI-FINALS (SET RESULTS IN PPV CARD)
                </div>
                {semis.map((sf, i) => (
                  <div
                    key={i}
                    style={{
                      background: '#0d0f1a',
                      border: '1px solid #1a1a2e',
                      borderRadius: 7,
                      padding: '12px 13px',
                      marginBottom: 7,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 9,
                        color: '#444',
                        letterSpacing: 2,
                        marginBottom: 8,
                      }}
                    >
                      {sf.label}
                    </div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <span
                        style={{ fontSize: 14, fontWeight: 700, color: '#888' }}
                      >
                        {sf.w1}
                      </span>
                      <span style={{ fontSize: 10, color: '#333' }}>vs</span>
                      <span
                        style={{
                          fontSize: 14,
                          fontWeight: 700,
                          color: '#888',
                          textAlign: 'right',
                        }}
                      >
                        {sf.w2}
                      </span>
                    </div>
                  </div>
                ))}

                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: 3,
                    color: '#666',
                    marginTop: 14,
                    marginBottom: 10,
                  }}
                >
                  FINAL (SET RESULT IN PPV CARD)
                </div>
                <div
                  style={{
                    background: '#0d0f1a',
                    border: '1px solid #cd7f3233',
                    borderRadius: 7,
                    padding: '12px 13px',
                  }}
                >
                  <div
                    style={{
                      fontSize: 9,
                      color: '#cd7f32',
                      letterSpacing: 2,
                      marginBottom: 8,
                      opacity: 0.8,
                    }}
                  >
                    CONTINENTAL CHAMPIONSHIP FINAL
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <span
                      style={{ fontSize: 14, fontWeight: 700, color: '#555' }}
                    >
                      TBD
                    </span>
                    <span style={{ fontSize: 10, color: '#333' }}>vs</span>
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 700,
                        color: '#555',
                        textAlign: 'right',
                      }}
                    >
                      TBD
                    </span>
                  </div>
                  <div style={{ fontSize: 10, color: '#444', marginTop: 6 }}>
                    Populated automatically after semi-final results are set
                  </div>
                </div>
              </div>
            </>
          )}
          {tournamentChamp && (
            <div
              style={{
                marginTop: 16,
                background: 'linear-gradient(135deg,#1a1200,#0a0a14)',
                border: '2px solid #cd7f32',
                borderRadius: 10,
                padding: '20px 14px',
                textAlign: 'center',
              }}
            >
              <div style={{ fontSize: 20, marginBottom: 5 }}>🌍</div>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: 4,
                  color: '#cd7f32',
                  opacity: 0.8,
                  marginBottom: 4,
                }}
              >
                CONTINENTAL CLASSIC CHAMPION
              </div>
              <div
                style={{
                  fontSize: 24,
                  fontWeight: 900,
                  color: '#cd7f32',
                  letterSpacing: 2,
                }}
              >
                {tournamentChamp}
              </div>
              <div style={{ fontSize: 11, color: '#555', marginTop: 6 }}>
                AEW Continental Championship
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
