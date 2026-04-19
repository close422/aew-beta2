import { BeltIcon, C1Badge } from '../components';

export default function RosterPage({
  filteredRoster,
  records,
  status,
  getHotCold,
  getChampionBelts,
  getContenderBelts,
  setLogModal,
  expandStatus,
  setExpandStatus,
  confirmDelete,
  setConfirmDelete,
  deleteWrestler,
  resetRecord,
  setHotColdOverride,
  toggleInjured,
  setInjuryNote,
  addWrestlerOpen,
  setAddWrestlerOpen,
  newWName,
  setNewWName,
  newWGender,
  setNewWGender,
  addWrestler,
  rosterSearch,
  setRosterSearch,
  rosterSort,
  setRosterSort,
  rosterFilter,
  setRosterFilter,
}) {
  return (
    <div className="fi">
      <button
        className="btn"
        onClick={() => setAddWrestlerOpen((o) => !o)}
        style={{
          width: '100%',
          background: '#1a1a2e',
          color: '#888',
          border: '1px solid #252535',
          fontSize: 11,
          padding: '9px',
          marginBottom: addWrestlerOpen ? 8 : 14,
        }}
      >
        {addWrestlerOpen ? '▲ CANCEL' : '+ ADD WRESTLER'}
      </button>
      {addWrestlerOpen && (
        <div
          style={{
            background: '#0d0f1a',
            border: '1px solid #1e6bff33',
            borderRadius: 7,
            padding: 12,
            marginBottom: 14,
          }}
        >
          <div
            style={{
              fontSize: 9,
              color: '#555',
              letterSpacing: 2,
              marginBottom: 8,
            }}
          >
            NEW WRESTLER
          </div>
          <input
            className="inp"
            placeholder="Name..."
            value={newWName}
            onChange={(e) => setNewWName(e.target.value)}
            style={{ marginBottom: 6 }}
          />
          <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
            {[
              ['M', 'MEN'],
              ['F', 'WOMEN'],
            ].map(([v, l]) => (
              <button
                key={v}
                className="btn"
                onClick={() => setNewWGender(v)}
                style={{
                  flex: 1,
                  background: newWGender === v ? '#1e6bff' : '#1a1a2e',
                  color: newWGender === v ? '#fff' : '#555',
                  border: `1px solid ${
                    newWGender === v ? '#1e6bff' : '#252535'
                  }`,
                  fontSize: 11,
                  padding: '7px',
                }}
              >
                {l}
              </button>
            ))}
          </div>
          <button
            className="btn"
            onClick={addWrestler}
            disabled={!newWName.trim()}
            style={{
              width: '100%',
              background: newWName.trim() ? '#1e6bff' : '#1a1a2e',
              color: newWName.trim() ? '#fff' : '#444',
              border: 'none',
              fontSize: 12,
              padding: '9px',
              fontWeight: 900,
            }}
          >
            ✓ ADD TO ROSTER
          </button>
        </div>
      )}

      <input
        className="inp"
        placeholder="🔍 Search roster..."
        value={rosterSearch}
        onChange={(e) => setRosterSearch(e.target.value)}
        style={{ marginBottom: 10 }}
      />
      <div
        style={{
          display: 'flex',
          gap: 4,
          marginBottom: 8,
          alignItems: 'center',
        }}
      >
        <span
          style={{
            fontSize: 9,
            color: '#444',
            letterSpacing: 2,
            flexShrink: 0,
          }}
        >
          SORT
        </span>
        {[
          ['name', 'A–Z'],
          ['wins', 'WINS'],
          ['losses', 'LOSSES'],
          ['pct', 'WIN %'],
        ].map(([v, l]) => (
          <button
            key={v}
            className="btn"
            onClick={() => setRosterSort(v)}
            style={{
              background: rosterSort === v ? '#2a2a3a' : 'transparent',
              color: rosterSort === v ? '#fff' : '#444',
              border: `1px solid ${rosterSort === v ? '#3a3a4a' : '#1a1a2e'}`,
              fontSize: 10,
              padding: '4px 9px',
            }}
          >
            {l}
          </button>
        ))}
      </div>
      <div
        style={{ display: 'flex', gap: 4, flexWrap: 'wrap', marginBottom: 14 }}
      >
        {[
          ['all', 'ALL'],
          ['men', 'MEN'],
          ['women', 'WOMEN'],
          ['hot', '🔥 HOT'],
          ['cold', '🥶 COLD'],
          ['injured', '🤕'],
        ].map(([v, l]) => (
          <button
            key={v}
            className="btn"
            onClick={() => setRosterFilter(v)}
            style={{
              background: rosterFilter === v ? '#1e6bff' : '#0d0f1a',
              color: rosterFilter === v ? '#fff' : '#444',
              border: `1px solid ${rosterFilter === v ? '#1e6bff' : '#1a1a2e'}`,
              fontSize: 10,
              padding: '5px 9px',
            }}
          >
            {l}
          </button>
        ))}
        <button
          className="btn"
          onClick={() => setRosterFilter('contenders')}
          style={{
            background: rosterFilter === 'contenders' ? '#4f46e5' : '#0d0f1a',
            border: `1px solid ${
              rosterFilter === 'contenders' ? '#4f46e5' : '#1a1a2e'
            }`,
            fontSize: 10,
            padding: '4px 8px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <C1Badge
            style={{
              background:
                rosterFilter === 'contenders'
                  ? 'rgba(255,255,255,0.25)'
                  : 'undefined',
              boxShadow: 'none',
            }}
          />
        </button>
        <button
          className="btn"
          onClick={() => setRosterFilter('champions')}
          style={{
            background: rosterFilter === 'champions' ? '#1a1a2e' : '#0d0f1a',
            border: `1px solid ${
              rosterFilter === 'champions' ? '#f0b40055' : '#1a1a2e'
            }`,
            padding: '3px 6px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <BeltIcon id="world" size={15} />
        </button>
      </div>

      {(rosterFilter === 'hot' || rosterFilter === 'cold') && (
        <div
          style={{
            marginBottom: 14,
            padding: '10px 12px',
            background: rosterFilter === 'hot' ? '#1a0800' : '#00081a',
            border: `1px solid ${
              rosterFilter === 'hot' ? '#ff884422' : '#88aaff22'
            }`,
            borderRadius: 6,
            fontSize: 12,
            color: rosterFilter === 'hot' ? '#aa6633' : '#4466aa',
            lineHeight: 1.6,
          }}
        >
          <span
            style={{
              fontWeight: 700,
              color: rosterFilter === 'hot' ? '#ff8844' : '#88aaff',
            }}
          >
            {rosterFilter === 'hot' ? '🔥 HOT' : '🥶 COLD'} form
          </span>{' '}
          is automatically assigned after 3 consecutive{' '}
          {rosterFilter === 'hot' ? 'wins' : 'losses'} in logged matches. To set
          it manually — or override it — tap the{' '}
          <span style={{ color: '#888' }}>⚙</span> icon on any wrestler.
        </div>
      )}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 5,
          marginBottom: 14,
        }}
      >
        {filteredRoster.map((w) => {
          const r = records[w.name] || { w: 0, l: 0, d: 0 };
          const tot = r.w + r.l + r.d;
          const pct = tot > 0 ? Math.round((r.w / tot) * 100) : null;
          const hc = getHotCold(w.name);
          const isManualHC = !!status[w.name]?.hotCold;
          const injured = status[w.name]?.injured;
          const injuryNote = status[w.name]?.injuryNote || '';
          const belts = getChampionBelts(w.name);
          const contenderOf = getContenderBelts(w.name);
          const isOpen = expandStatus === w.name;
          return (
            <div
              key={w.name}
              style={{
                background: injured
                  ? '#120a0a'
                  : tot > 0
                  ? '#0d1018'
                  : '#0d0f1a',
                border: `1px solid ${
                  injured ? '#5a1a1a' : tot > 0 ? '#1a2030' : '#1a1a2e'
                }`,
                borderRadius: 7,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                {/* Left: name + badges */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      flexWrap: 'wrap',
                      marginBottom: 4,
                    }}
                  >
                    {hc === 'hot' && <span style={{ fontSize: 13 }}>🔥</span>}
                    {hc === 'cold' && <span style={{ fontSize: 13 }}>🥶</span>}
                    {injured && <span style={{ fontSize: 13 }}>🤕</span>}
                    {belts.map((b) => (
                      <span
                        key={b.id}
                        style={{ display: 'inline-flex', alignItems: 'center' }}
                      >
                        <BeltIcon id={b.id} size={16} />
                      </span>
                    ))}
                    {contenderOf.map((b) => (
                      <C1Badge
                        key={b.id}
                        style={{ fontSize: 9, padding: '1px 4px' }}
                      />
                    ))}
                  </div>
                  {/* Name + W/L/D side by side */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      flexWrap: 'wrap',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 18,
                        fontWeight: 900,
                        color: injured ? '#aa5555' : '#fff',
                        letterSpacing: 1,
                        lineHeight: 1.1,
                      }}
                    >
                      {w.name}
                    </div>
                    {/* W/L/D inline to the right of name */}
                    <div
                      style={{
                        display: 'flex',
                        gap: 0,
                        borderRadius: 5,
                        overflow: 'hidden',
                        flexShrink: 0,
                      }}
                    >
                      {[
                        ['W', r.w, '#1a3a1a', '#66cc88'],
                        ['L', r.l, '#3a1a1a', '#cc5555'],
                        ['D', r.d, '#2a2200', '#ccaa44'],
                      ].map(([label, val, bg, col]) => (
                        <div
                          key={label}
                          style={{
                            background: bg,
                            padding: '4px 10px',
                            textAlign: 'center',
                            borderRight: '1px solid #0d0f1a',
                          }}
                        >
                          <div
                            style={{
                              fontSize: 17,
                              fontWeight: 900,
                              color: col,
                              lineHeight: 1,
                            }}
                          >
                            {val}
                          </div>
                          <div
                            style={{
                              fontSize: 9,
                              color: col,
                              opacity: 0.6,
                              letterSpacing: 1,
                            }}
                          >
                            {label}
                          </div>
                        </div>
                      ))}
                      {pct !== null && (
                        <div
                          style={{
                            background: '#1a1a2e',
                            padding: '4px 10px',
                            textAlign: 'center',
                          }}
                        >
                          <div
                            style={{
                              fontSize: 17,
                              fontWeight: 900,
                              color: '#aaa',
                              lineHeight: 1,
                            }}
                          >
                            {pct}%
                          </div>
                          <div
                            style={{
                              fontSize: 9,
                              color: '#555',
                              letterSpacing: 1,
                            }}
                          >
                            WIN
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  {injured && injuryNote && (
                    <div
                      style={{
                        fontSize: 11,
                        color: '#aa5555',
                        marginTop: 4,
                        fontStyle: 'italic',
                      }}
                    >
                      {injuryNote}
                    </div>
                  )}
                </div>
                {/* Right: gender tag + action buttons */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 5,
                    alignItems: 'flex-end',
                    flexShrink: 0,
                  }}
                >
                  <span
                    style={{
                      fontSize: 9,
                      fontWeight: 700,
                      letterSpacing: 1,
                      background: w.gender === 'F' ? '#e040c015' : '#1e6bff15',
                      color: w.gender === 'F' ? '#e090d0' : '#6eb0ff',
                      padding: '2px 6px',
                      borderRadius: 3,
                    }}
                  >
                    {w.gender === 'F' ? 'WOMEN' : 'MEN'}
                  </span>
                  <button
                    className="btn"
                    onClick={() => setLogModal(w.name)}
                    style={{
                      background: '#1e6bff',
                      color: '#fff',
                      fontSize: 10,
                      padding: '6px 10px',
                      fontWeight: 900,
                    }}
                  >
                    + LOG
                  </button>
                  <button
                    className="btn"
                    onClick={() => setExpandStatus(isOpen ? null : w.name)}
                    style={{
                      background: isOpen ? '#2a2a3a' : '#1a1a2e',
                      color: '#888',
                      border: '1px solid #252535',
                      fontSize: 10,
                      padding: '5px 9px',
                    }}
                  >
                    ⚙
                  </button>
                  {tot > 0 && (
                    <button
                      className="btn"
                      onClick={() => resetRecord(w.name)}
                      style={{
                        background: 'transparent',
                        color: '#ff444455',
                        border: '1px solid #ff444422',
                        fontSize: 9,
                        padding: '3px 7px',
                      }}
                    >
                      RESET
                    </button>
                  )}
                  {confirmDelete === w.name ? (
                    <div style={{ display: 'flex', gap: 3 }}>
                      <button
                        className="btn"
                        onClick={() => deleteWrestler(w.name)}
                        style={{
                          background: '#3a0a0a',
                          color: '#ff6666',
                          border: '1px solid #ff444433',
                          fontSize: 9,
                          padding: '3px 7px',
                        }}
                      >
                        YES
                      </button>
                      <button
                        className="btn"
                        onClick={() => setConfirmDelete(null)}
                        style={{
                          background: '#1a1a2e',
                          color: '#888',
                          border: '1px solid #252535',
                          fontSize: 9,
                          padding: '3px 7px',
                        }}
                      >
                        NO
                      </button>
                    </div>
                  ) : (
                    <button
                      className="btn"
                      onClick={() => setConfirmDelete(w.name)}
                      style={{
                        background: 'transparent',
                        color: '#ff333333',
                        border: 'none',
                        fontSize: 9,
                        padding: '3px 7px',
                      }}
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>

              {isOpen && (
                <div
                  style={{
                    background: '#080a14',
                    borderTop: '1px solid #1a1a2e',
                    padding: '10px 14px',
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
                    OVERRIDE / MANAGE
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: 5,
                      flexWrap: 'wrap',
                      marginBottom: 8,
                    }}
                  >
                    {[
                      ['hot', '🔥 HOT'],
                      ['cold', '🥶 COLD'],
                      ['neutral', '— NEUTRAL'],
                    ].map(([val, label]) => (
                      <button
                        key={val}
                        className="btn"
                        onClick={() =>
                          setHotColdOverride(
                            w.name,
                            val === 'neutral' ? null : val
                          )
                        }
                        style={{
                          fontSize: 10,
                          padding: '5px 10px',
                          background:
                            status[w.name]?.hotCold === val ||
                            (val === 'neutral' && !status[w.name]?.hotCold)
                              ? '#2a2a3a'
                              : '#1a1a2e',
                          color:
                            status[w.name]?.hotCold === val ||
                            (val === 'neutral' && !status[w.name]?.hotCold)
                              ? '#fff'
                              : '#555',
                          border: '1px solid #252535',
                        }}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <div
                    style={{
                      display: 'flex',
                      gap: 5,
                      alignItems: 'center',
                      marginBottom: 8,
                    }}
                  >
                    <button
                      className="btn"
                      onClick={() => toggleInjured(w.name)}
                      style={{
                        fontSize: 10,
                        padding: '5px 10px',
                        background: injured ? '#3a1a1a' : '#1a1a2e',
                        color: injured ? '#ff8888' : '#555',
                        border: '1px solid #252535',
                      }}
                    >
                      🤕 {injured ? 'MARK HEALTHY' : 'MARK INJURED'}
                    </button>
                  </div>
                  {injured && (
                    <input
                      className="inp"
                      placeholder="Injury note..."
                      value={injuryNote}
                      onChange={(e) => setInjuryNote(w.name, e.target.value)}
                      style={{ fontSize: 12 }}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
