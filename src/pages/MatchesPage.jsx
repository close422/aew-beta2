import { BeltIcon, C1Badge, WrestlerPicker, StarRating } from '../components';
import { MATCH_TYPES } from '../constants';

// Quick-pick a tag team stable to fill two wrestler slots
function TagTeamPicker({
  stables,
  wrestlers,
  onPickTeam,
  teamIdx,
  accentColor,
}) {
  const tagTeams = (stables || []).filter(
    (s) => s.type === 'Tag Team' && s.members.filter(Boolean).length === 2
  );
  if (tagTeams.length === 0) return null;
  const slot0 = wrestlers[teamIdx * 2] || '';
  const slot1 = wrestlers[teamIdx * 2 + 1] || '';
  // Find if current slots match a tag team
  const matched = tagTeams.find(
    (t) =>
      (t.members[0] === slot0 && t.members[1] === slot1) ||
      (t.members[1] === slot0 && t.members[0] === slot1)
  );
  return (
    <div style={{ marginBottom: 6 }}>
      <select
        className="inp"
        value={matched?.id || ''}
        onChange={(e) => {
          if (!e.target.value) return;
          const team = tagTeams.find((t) => t.id === e.target.value);
          if (team) onPickTeam(team.members[0], team.members[1]);
        }}
        style={{
          fontSize: 11,
          background: '#0d0f1a',
          color: matched ? accentColor : '#555',
          border: `1px solid ${matched ? accentColor + '55' : '#252535'}`,
        }}
      >
        <option value="">🤝 Quick-pick tag team...</option>
        {tagTeams.map((t) => (
          <option key={t.id} value={t.id}>
            {t.name} ({t.members.join(' & ')})
          </option>
        ))}
      </select>
    </div>
  );
}

export default function MatchesPage({
  matchTab,
  setMatchTab,
  // Dynamite
  dmType,
  handleDmTypeChange,
  dmWrestlers,
  setDmWrestlers,
  dmCBRWinner,
  setDmCBRWinner,
  dmTitle,
  setDmTitle,
  dmContenderTitle,
  setDmContenderTitle,
  dmNotes,
  setDmNotes,
  dmStars,
  setDmStars,
  dmResult,
  setDmResult,
  logDynamiteMatch,
  dmOtherName,
  setDmOtherName,
  dmOtherSubtype,
  setDmOtherSubtype,
  // Rampage
  rpType,
  handleRpTypeChange,
  rpWrestlers,
  setRpWrestlers,
  rpCBRWinner,
  setRpCBRWinner,
  rpTitle,
  setRpTitle,
  rpContenderTitle,
  setRpContenderTitle,
  rpNotes,
  setRpNotes,
  rpStars,
  setRpStars,
  rpResult,
  setRpResult,
  logRampageMatch,
  rpOtherName,
  setRpOtherName,
  rpOtherSubtype,
  setRpOtherSubtype,
  // PPV
  ppvName,
  setPpvName,
  ppvCard,
  setPpvCard,
  allPPVs,
  customPPVs,
  confirmDeletePPV,
  setConfirmDeletePPV,
  deleteCustomPPV,
  setDeletedDefaultPPVs,
  createPPVOpen,
  setCreatePPVOpen,
  newPPVName,
  setNewPPVName,
  addCustomPPV,
  ppvSlot,
  setPpvSlot,
  slotsForType,
  addToPpvCard,
  ppvSegType,
  setPpvSegType,
  ppvSegWrestler,
  setPpvSegWrestler,
  ppvSegName,
  setPpvSegName,
  addSegmentToPpv,
  setPpvItemResult,
  setPpvItemStars,
  setPpvCBRWinner,
  lockInPpv,
  // History
  histFilter,
  setHistFilter,
  filteredShows,
  grouped,
  expandShow,
  setExpandShow,
  deleteShowFromLog,
  deleteMatchFromLog,
  // Shared
  matchLog,
  allTitles,
  champs,
  PP,
}) {
  const { stables } = PP;

  // Filter titles to only those whose champion is currently in the match
  function titlesForParticipants(wrestlers) {
    if (!wrestlers || wrestlers.filter(Boolean).length === 0) return [];
    return allTitles.filter((t) => {
      const holder = champs[t.id]?.holder || '';
      if (!holder || holder === 'Vacant') return false;
      return wrestlers.some((w) => {
        if (!w) return false;
        return (
          holder === w ||
          holder.includes(` & ${w}`) ||
          holder.startsWith(`${w} &`)
        );
      });
    });
  }

  // Filter contender titles based on match type — tag matches only show tag titles, singles/multi show singles titles
  function contenderTitlesFor(matchType) {
    const isTagMatch = matchType === 'Tag Team';
    return allTitles.filter((t) =>
      isTagMatch ? t.type === 'Tag Team' : t.type !== 'Tag Team'
    );
  }

  return (
    <div className="fi">
      <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
        {[
          ['dynamite', '⚡ DYNAMITE'],
          ['rampage', '🔥 RAMPAGE'],
          ['ppv', '🎪 PPV CARD'],
          ['history', '📋 HISTORY'],
        ].map(([id, label]) => (
          <button
            key={id}
            className="btn"
            onClick={() => setMatchTab(id)}
            style={{
              background:
                matchTab === id
                  ? id === 'ppv'
                    ? '#1a0a1a'
                    : id === 'history'
                    ? '#1a1a0a'
                    : id === 'rampage'
                    ? '#1a0a00'
                    : '#0a1628'
                  : '#0d0f1a',
              color:
                matchTab === id
                  ? id === 'ppv'
                    ? '#e040c0'
                    : id === 'history'
                    ? '#f0b400'
                    : id === 'rampage'
                    ? '#ff8844'
                    : '#7eb8ff'
                  : '#444',
              border: `1px solid ${
                matchTab === id
                  ? id === 'ppv'
                    ? '#e040c044'
                    : id === 'history'
                    ? '#f0b40044'
                    : id === 'rampage'
                    ? '#ff884444'
                    : '#1e6bff44'
                  : '#1a1a2e'
              }`,
              fontSize: 11,
              padding: '7px 10px',
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {matchTab === 'dynamite' && (
        <div>
          <div
            style={{
              fontSize: 10,
              letterSpacing: 3,
              color: '#7eb8ff',
              marginBottom: 12,
              opacity: 0.7,
            }}
          >
            QUICK MATCH LOG
          </div>
          <div style={{ marginBottom: 8 }}>
            <div
              style={{
                fontSize: 9,
                color: '#555',
                letterSpacing: 2,
                marginBottom: 4,
              }}
            >
              MATCH TYPE
            </div>
            <select
              className="inp"
              value={dmType}
              onChange={(e) => handleDmTypeChange(e.target.value)}
            >
              {MATCH_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          {dmType === 'Other' && (
            <div style={{ marginBottom: 8 }}>
              <div
                style={{
                  fontSize: 9,
                  color: '#555',
                  letterSpacing: 2,
                  marginBottom: 4,
                }}
              >
                MATCH NAME
              </div>
              <input
                className="inp"
                placeholder="e.g. Texas Death Match, I Quit Match..."
                value={dmOtherName}
                onChange={(e) => setDmOtherName(e.target.value)}
                style={{ marginBottom: 6 }}
              />
              <div
                style={{
                  fontSize: 9,
                  color: '#555',
                  letterSpacing: 2,
                  marginBottom: 4,
                }}
              >
                MATCH STRUCTURE
              </div>
              <div style={{ display: 'flex', gap: 5 }}>
                {[
                  ['Singles', '1v1'],
                  ['Tag Team', 'TAG'],
                  ['Triple Threat', '3-WAY'],
                  ['Fatal 4-Way', '4-WAY'],
                ].map(([v, l]) => (
                  <button
                    key={v}
                    className="btn"
                    onClick={() => setDmOtherSubtype(v)}
                    style={{
                      flex: 1,
                      fontSize: 9,
                      padding: '5px 2px',
                      background: dmOtherSubtype === v ? '#1e6bff' : '#1a1a2e',
                      color: dmOtherSubtype === v ? '#fff' : '#555',
                      border: `1px solid ${
                        dmOtherSubtype === v ? '#1e6bff' : '#252535'
                      }`,
                    }}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          )}
          {dmType === 'Casino Battle Royale' ? (
            <div style={{ marginBottom: 12 }}>
              <div
                style={{
                  fontSize: 9,
                  color: '#555',
                  letterSpacing: 2,
                  marginBottom: 4,
                }}
              >
                WINNER
              </div>
              <WrestlerPicker
                label={null}
                value={dmCBRWinner}
                onSelect={setDmCBRWinner}
                accentColor="#7eb8ff"
                {...PP}
              />
            </div>
          ) : (
            <>
              {dmType === 'Tag Team' && (
                <div style={{ marginBottom: 4 }}>
                  <div
                    style={{
                      fontSize: 9,
                      color: '#555',
                      letterSpacing: 2,
                      marginBottom: 4,
                    }}
                  >
                    TEAM A
                  </div>
                  <TagTeamPicker
                    stables={stables}
                    wrestlers={dmWrestlers}
                    teamIdx={0}
                    accentColor="#7eb8ff"
                    onPickTeam={(m1, m2) =>
                      setDmWrestlers((p) => [m1, m2, p[2] || '', p[3] || ''])
                    }
                  />
                </div>
              )}
              {dmWrestlers.map((val, i) => (
                <WrestlerPicker
                  key={i}
                  label={
                    dmType === 'Tag Team'
                      ? i === 2
                        ? 'TEAM B'
                        : i === 3
                        ? null
                        : `Partner ${i + 1}`
                      : `WRESTLER ${i + 1}`
                  }
                  value={val}
                  onSelect={(name) =>
                    setDmWrestlers((p) => p.map((v, j) => (j === i ? name : v)))
                  }
                  accentColor="#7eb8ff"
                  {...PP}
                />
              ))}
              {dmType === 'Tag Team' && (
                <div style={{ marginTop: 4, marginBottom: 4 }}>
                  <div
                    style={{
                      fontSize: 9,
                      color: '#555',
                      letterSpacing: 2,
                      marginBottom: 4,
                    }}
                  >
                    TEAM B
                  </div>
                  <TagTeamPicker
                    stables={stables}
                    wrestlers={dmWrestlers}
                    teamIdx={1}
                    accentColor="#7eb8ff"
                    onPickTeam={(m1, m2) =>
                      setDmWrestlers((p) => [p[0] || '', p[1] || '', m1, m2])
                    }
                  />
                </div>
              )}
            </>
          )}
          {/* Title on the line — only show if a champion is a participant */}
          {titlesForParticipants(dmWrestlers).length > 0 && (
            <div style={{ marginBottom: 8 }}>
              <div
                style={{
                  fontSize: 9,
                  color: '#555',
                  letterSpacing: 2,
                  marginBottom: 4,
                }}
              >
                TITLE ON THE LINE (optional)
              </div>
              <select
                className="inp"
                value={dmTitle}
                onChange={(e) => setDmTitle(e.target.value)}
              >
                <option value="">None</option>
                {titlesForParticipants(dmWrestlers).map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div style={{ marginBottom: 8 }}>
            <div
              style={{
                fontSize: 9,
                color: '#555',
                letterSpacing: 2,
                marginBottom: 4,
              }}
            >
              #1 CONTENDERSHIP ON THE LINE (optional)
            </div>
            <select
              className="inp"
              value={dmContenderTitle}
              onChange={(e) => setDmContenderTitle(e.target.value)}
            >
              <option value="">None</option>
              {contenderTitlesFor(
                dmType === 'Other' ? dmOtherSubtype : dmType
              ).map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            {dmContenderTitle && (
              <div
                style={{
                  fontSize: 10,
                  color: '#a0a0cc',
                  marginTop: 3,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                Match winner becomes <C1Badge /> contender
              </div>
            )}
          </div>
          <div style={{ marginBottom: 8 }}>
            <div
              style={{
                fontSize: 9,
                color: '#555',
                letterSpacing: 2,
                marginBottom: 4,
              }}
            >
              NOTES (optional)
            </div>
            <input
              className="inp"
              placeholder="e.g. great match, interference..."
              value={dmNotes}
              onChange={(e) => setDmNotes(e.target.value)}
            />
          </div>
          <div style={{ marginBottom: 12 }}>
            <div
              style={{
                fontSize: 9,
                color: '#555',
                letterSpacing: 2,
                marginBottom: 6,
              }}
            >
              MATCH RATING
            </div>
            <StarRating value={dmStars} onChange={setDmStars} />
          </div>
          {dmType !== 'Casino Battle Royale' &&
            dmWrestlers.filter(Boolean).length >= 2 && (
              <div style={{ marginBottom: 12 }}>
                <div
                  style={{
                    fontSize: 9,
                    color: '#555',
                    letterSpacing: 2,
                    marginBottom: 8,
                  }}
                >
                  RESULT
                </div>
                <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                  {dmType === 'Tag Team' ? (
                    <>
                      <button
                        className="btn"
                        onClick={() =>
                          setDmResult(dmResult === 'teamA' ? null : 'teamA')
                        }
                        style={{
                          flex: 1,
                          fontSize: 11,
                          padding: '8px 4px',
                          fontWeight: 900,
                          lineHeight: 1.3,
                          background:
                            dmResult === 'teamA' ? '#1e6bff' : '#1a1a2e',
                          color: dmResult === 'teamA' ? '#fff' : '#555',
                          border: `1px solid ${
                            dmResult === 'teamA' ? '#1e6bff' : '#252535'
                          }`,
                        }}
                      >
                        {[dmWrestlers[0], dmWrestlers[1]]
                          .filter(Boolean)
                          .join(' & ') || 'Team A'}
                      </button>
                      <button
                        className="btn"
                        onClick={() =>
                          setDmResult(dmResult === 'teamB' ? null : 'teamB')
                        }
                        style={{
                          flex: 1,
                          fontSize: 11,
                          padding: '8px 4px',
                          fontWeight: 900,
                          lineHeight: 1.3,
                          background:
                            dmResult === 'teamB' ? '#1e6bff' : '#1a1a2e',
                          color: dmResult === 'teamB' ? '#fff' : '#555',
                          border: `1px solid ${
                            dmResult === 'teamB' ? '#1e6bff' : '#252535'
                          }`,
                        }}
                      >
                        {[dmWrestlers[2], dmWrestlers[3]]
                          .filter(Boolean)
                          .join(' & ') || 'Team B'}
                      </button>
                    </>
                  ) : (
                    dmWrestlers.filter(Boolean).map((w, i) => (
                      <button
                        key={i}
                        className="btn"
                        onClick={() => setDmResult(dmResult === i ? null : i)}
                        style={{
                          flex: 1,
                          fontSize: 11,
                          padding: '8px 4px',
                          fontWeight: 900,
                          lineHeight: 1.3,
                          background: dmResult === i ? '#1e6bff' : '#1a1a2e',
                          color: dmResult === i ? '#fff' : '#555',
                          border: `1px solid ${
                            dmResult === i ? '#1e6bff' : '#252535'
                          }`,
                        }}
                      >
                        {w}
                      </button>
                    ))
                  )}
                  <button
                    className="btn"
                    onClick={() =>
                      setDmResult(dmResult === 'draw' ? null : 'draw')
                    }
                    style={{
                      flex: '0 0 auto',
                      fontSize: 10,
                      padding: '8px 10px',
                      background: dmResult === 'draw' ? '#665500' : '#2a2200',
                      color: dmResult === 'draw' ? '#ffcc00' : '#ccaa44',
                      border: `1px solid ${
                        dmResult === 'draw' ? '#665500' : '#4a4200'
                      }`,
                    }}
                  >
                    DRAW
                  </button>
                </div>
              </div>
            )}
          <button
            className="btn"
            onClick={logDynamiteMatch}
            disabled={
              dmType === 'Casino Battle Royale'
                ? !dmCBRWinner
                : dmWrestlers.filter(Boolean).length < 2 || dmResult === null
            }
            style={{
              width: '100%',
              background: (
                dmType === 'Casino Battle Royale'
                  ? dmCBRWinner
                  : dmWrestlers.filter(Boolean).length >= 2 && dmResult !== null
              )
                ? '#1e6bff'
                : '#1a1a2e',
              color: (
                dmType === 'Casino Battle Royale'
                  ? dmCBRWinner
                  : dmWrestlers.filter(Boolean).length >= 2 && dmResult !== null
              )
                ? '#fff'
                : '#444',
              border: 'none',
              fontSize: 13,
              padding: '12px',
              fontWeight: 900,
            }}
          >
            ✓ LOG MATCH
          </button>
          {matchLog.filter((m) => m.showType === 'dynamite').length > 0 && (
            <div style={{ marginTop: 20 }}>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: 3,
                  color: '#444',
                  marginBottom: 8,
                }}
              >
                RECENT
              </div>
              {matchLog
                .filter((m) => m.showType === 'dynamite')
                .slice(-5)
                .reverse()
                .map((m) => (
                  <div
                    key={m.id}
                    style={{
                      background: '#0d0f1a',
                      border: '1px solid #1a1a2e',
                      borderRadius: 5,
                      padding: '8px 10px',
                      marginBottom: 4,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div style={{ fontSize: 13, fontWeight: 700, flex: 1 }}>
                        {m.wrestlers?.filter(Boolean).map((w, i) => (
                          <span key={i}>
                            <span
                              style={{
                                color: w === m.winner ? '#7eb8ff' : '#666',
                              }}
                            >
                              {w === m.winner ? '⭐ ' : ''}
                              {w}
                            </span>
                            {i < m.wrestlers.filter(Boolean).length - 1 && (
                              <span style={{ color: '#333' }}> vs </span>
                            )}
                          </span>
                        ))}
                        {m.type === 'Casino Battle Royale' && (
                          <span style={{ color: '#7eb8ff' }}>
                            ⭐ {m.winner}{' '}
                            <span
                              style={{
                                color: '#555',
                                fontWeight: 400,
                                fontSize: 11,
                              }}
                            >
                              wins Battle Royale
                            </span>
                          </span>
                        )}
                      </div>
                      {m.stars > 0 && (
                        <div
                          style={{
                            fontSize: 12,
                            color: '#f0b400',
                            flexShrink: 0,
                            marginLeft: 8,
                          }}
                        >
                          {m.stars}★
                        </div>
                      )}
                    </div>
                    <div style={{ fontSize: 10, color: '#444', marginTop: 2 }}>
                      {m.type}
                      {m.title
                        ? ` · 🏆 ${
                            allTitles.find((t) => t.id === m.title)?.name ||
                            m.title
                          }`
                        : ''}
                      {m.winner === 'Draw' ? ' · DRAW' : ''}
                      {m.notes ? ` · ${m.notes}` : ''}
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      )}

      {matchTab === 'rampage' && (
        <div>
          <div
            style={{
              fontSize: 10,
              letterSpacing: 3,
              color: '#ff8844',
              marginBottom: 12,
              opacity: 0.7,
            }}
          >
            QUICK MATCH LOG
          </div>
          <div style={{ marginBottom: 8 }}>
            <div
              style={{
                fontSize: 9,
                color: '#555',
                letterSpacing: 2,
                marginBottom: 4,
              }}
            >
              MATCH TYPE
            </div>
            <select
              className="inp"
              value={rpType}
              onChange={(e) => handleRpTypeChange(e.target.value)}
            >
              {MATCH_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          {rpType === 'Other' && (
            <div style={{ marginBottom: 8 }}>
              <div
                style={{
                  fontSize: 9,
                  color: '#555',
                  letterSpacing: 2,
                  marginBottom: 4,
                }}
              >
                MATCH NAME
              </div>
              <input
                className="inp"
                placeholder="e.g. Texas Death Match, I Quit Match..."
                value={rpOtherName}
                onChange={(e) => setRpOtherName(e.target.value)}
                style={{ marginBottom: 6 }}
              />
              <div
                style={{
                  fontSize: 9,
                  color: '#555',
                  letterSpacing: 2,
                  marginBottom: 4,
                }}
              >
                MATCH STRUCTURE
              </div>
              <div style={{ display: 'flex', gap: 5 }}>
                {[
                  ['Singles', '1v1'],
                  ['Tag Team', 'TAG'],
                  ['Triple Threat', '3-WAY'],
                  ['Fatal 4-Way', '4-WAY'],
                ].map(([v, l]) => (
                  <button
                    key={v}
                    className="btn"
                    onClick={() => setRpOtherSubtype(v)}
                    style={{
                      flex: 1,
                      fontSize: 9,
                      padding: '5px 2px',
                      background: rpOtherSubtype === v ? '#ff8844' : '#1a1a2e',
                      color: rpOtherSubtype === v ? '#fff' : '#555',
                      border: `1px solid ${
                        rpOtherSubtype === v ? '#ff8844' : '#252535'
                      }`,
                    }}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>
          )}
          {rpType === 'Casino Battle Royale' ? (
            <div style={{ marginBottom: 12 }}>
              <div
                style={{
                  fontSize: 9,
                  color: '#555',
                  letterSpacing: 2,
                  marginBottom: 4,
                }}
              >
                WINNER
              </div>
              <WrestlerPicker
                label={null}
                value={rpCBRWinner}
                onSelect={setRpCBRWinner}
                accentColor="#ff8844"
                {...PP}
              />
            </div>
          ) : (
            <>
              {rpType === 'Tag Team' && (
                <div style={{ marginBottom: 4 }}>
                  <div
                    style={{
                      fontSize: 9,
                      color: '#555',
                      letterSpacing: 2,
                      marginBottom: 4,
                    }}
                  >
                    TEAM A
                  </div>
                  <TagTeamPicker
                    stables={stables}
                    wrestlers={rpWrestlers}
                    teamIdx={0}
                    accentColor="#ff8844"
                    onPickTeam={(m1, m2) =>
                      setRpWrestlers((p) => [m1, m2, p[2] || '', p[3] || ''])
                    }
                  />
                </div>
              )}
              {rpWrestlers.map((val, i) => (
                <WrestlerPicker
                  key={i}
                  label={
                    rpType === 'Tag Team'
                      ? i === 2
                        ? 'TEAM B'
                        : i === 3
                        ? null
                        : `Partner ${i + 1}`
                      : `WRESTLER ${i + 1}`
                  }
                  value={val}
                  onSelect={(name) =>
                    setRpWrestlers((p) => p.map((v, j) => (j === i ? name : v)))
                  }
                  accentColor="#ff8844"
                  {...PP}
                />
              ))}
              {rpType === 'Tag Team' && (
                <div style={{ marginTop: 4, marginBottom: 4 }}>
                  <div
                    style={{
                      fontSize: 9,
                      color: '#555',
                      letterSpacing: 2,
                      marginBottom: 4,
                    }}
                  >
                    TEAM B
                  </div>
                  <TagTeamPicker
                    stables={stables}
                    wrestlers={rpWrestlers}
                    teamIdx={1}
                    accentColor="#ff8844"
                    onPickTeam={(m1, m2) =>
                      setRpWrestlers((p) => [p[0] || '', p[1] || '', m1, m2])
                    }
                  />
                </div>
              )}
            </>
          )}
          {/* Title on the line — only show if a champion is a participant */}
          {titlesForParticipants(rpWrestlers).length > 0 && (
            <div style={{ marginBottom: 8 }}>
              <div
                style={{
                  fontSize: 9,
                  color: '#555',
                  letterSpacing: 2,
                  marginBottom: 4,
                }}
              >
                TITLE ON THE LINE (optional)
              </div>
              <select
                className="inp"
                value={rpTitle}
                onChange={(e) => setRpTitle(e.target.value)}
              >
                <option value="">None</option>
                {titlesForParticipants(rpWrestlers).map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div style={{ marginBottom: 8 }}>
            <div
              style={{
                fontSize: 9,
                color: '#555',
                letterSpacing: 2,
                marginBottom: 4,
              }}
            >
              #1 CONTENDERSHIP ON THE LINE (optional)
            </div>
            <select
              className="inp"
              value={rpContenderTitle}
              onChange={(e) => setRpContenderTitle(e.target.value)}
            >
              <option value="">None</option>
              {contenderTitlesFor(
                rpType === 'Other' ? rpOtherSubtype : rpType
              ).map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            {rpContenderTitle && (
              <div
                style={{
                  fontSize: 10,
                  color: '#a0a0cc',
                  marginTop: 3,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 4,
                }}
              >
                Match winner becomes <C1Badge /> contender
              </div>
            )}
          </div>
          <div style={{ marginBottom: 8 }}>
            <div
              style={{
                fontSize: 9,
                color: '#555',
                letterSpacing: 2,
                marginBottom: 4,
              }}
            >
              NOTES (optional)
            </div>
            <input
              className="inp"
              placeholder="e.g. great match, interference..."
              value={rpNotes}
              onChange={(e) => setRpNotes(e.target.value)}
            />
          </div>
          <div style={{ marginBottom: 12 }}>
            <div
              style={{
                fontSize: 9,
                color: '#555',
                letterSpacing: 2,
                marginBottom: 6,
              }}
            >
              MATCH RATING
            </div>
            <StarRating value={rpStars} onChange={setRpStars} />
          </div>
          {rpType !== 'Casino Battle Royale' &&
            rpWrestlers.filter(Boolean).length >= 2 && (
              <div style={{ marginBottom: 12 }}>
                <div
                  style={{
                    fontSize: 9,
                    color: '#555',
                    letterSpacing: 2,
                    marginBottom: 8,
                  }}
                >
                  RESULT
                </div>
                <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
                  {rpType === 'Tag Team' ? (
                    <>
                      <button
                        className="btn"
                        onClick={() =>
                          setRpResult(rpResult === 'teamA' ? null : 'teamA')
                        }
                        style={{
                          flex: 1,
                          fontSize: 11,
                          padding: '8px 4px',
                          fontWeight: 900,
                          lineHeight: 1.3,
                          background:
                            rpResult === 'teamA' ? '#ff8844' : '#1a1a2e',
                          color: rpResult === 'teamA' ? '#fff' : '#555',
                          border: `1px solid ${
                            rpResult === 'teamA' ? '#ff8844' : '#252535'
                          }`,
                        }}
                      >
                        {[rpWrestlers[0], rpWrestlers[1]]
                          .filter(Boolean)
                          .join(' & ') || 'Team A'}
                      </button>
                      <button
                        className="btn"
                        onClick={() =>
                          setRpResult(rpResult === 'teamB' ? null : 'teamB')
                        }
                        style={{
                          flex: 1,
                          fontSize: 11,
                          padding: '8px 4px',
                          fontWeight: 900,
                          lineHeight: 1.3,
                          background:
                            rpResult === 'teamB' ? '#ff8844' : '#1a1a2e',
                          color: rpResult === 'teamB' ? '#fff' : '#555',
                          border: `1px solid ${
                            rpResult === 'teamB' ? '#ff8844' : '#252535'
                          }`,
                        }}
                      >
                        {[rpWrestlers[2], rpWrestlers[3]]
                          .filter(Boolean)
                          .join(' & ') || 'Team B'}
                      </button>
                    </>
                  ) : (
                    rpWrestlers.filter(Boolean).map((w, i) => (
                      <button
                        key={i}
                        className="btn"
                        onClick={() => setRpResult(rpResult === i ? null : i)}
                        style={{
                          flex: 1,
                          fontSize: 11,
                          padding: '8px 4px',
                          fontWeight: 900,
                          lineHeight: 1.3,
                          background: rpResult === i ? '#ff8844' : '#1a1a2e',
                          color: rpResult === i ? '#fff' : '#555',
                          border: `1px solid ${
                            rpResult === i ? '#ff8844' : '#252535'
                          }`,
                        }}
                      >
                        {w}
                      </button>
                    ))
                  )}
                  <button
                    className="btn"
                    onClick={() =>
                      setRpResult(rpResult === 'draw' ? null : 'draw')
                    }
                    style={{
                      flex: '0 0 auto',
                      fontSize: 10,
                      padding: '8px 10px',
                      background: rpResult === 'draw' ? '#665500' : '#2a2200',
                      color: rpResult === 'draw' ? '#ffcc00' : '#ccaa44',
                      border: `1px solid ${
                        rpResult === 'draw' ? '#665500' : '#4a4200'
                      }`,
                    }}
                  >
                    DRAW
                  </button>
                </div>
              </div>
            )}
          <button
            className="btn"
            onClick={logRampageMatch}
            disabled={
              rpType === 'Casino Battle Royale'
                ? !rpCBRWinner
                : rpWrestlers.filter(Boolean).length < 2 || rpResult === null
            }
            style={{
              width: '100%',
              background: (
                rpType === 'Casino Battle Royale'
                  ? rpCBRWinner
                  : rpWrestlers.filter(Boolean).length >= 2 && rpResult !== null
              )
                ? '#ff8844'
                : '#1a1a2e',
              color: (
                rpType === 'Casino Battle Royale'
                  ? rpCBRWinner
                  : rpWrestlers.filter(Boolean).length >= 2 && rpResult !== null
              )
                ? '#fff'
                : '#444',
              border: 'none',
              fontSize: 13,
              padding: '12px',
              fontWeight: 900,
            }}
          >
            ✓ LOG MATCH
          </button>
          {matchLog.filter((m) => m.showType === 'rampage').length > 0 && (
            <div style={{ marginTop: 20 }}>
              <div
                style={{
                  fontSize: 10,
                  letterSpacing: 3,
                  color: '#444',
                  marginBottom: 8,
                }}
              >
                RECENT
              </div>
              {matchLog
                .filter((m) => m.showType === 'rampage')
                .slice(-5)
                .reverse()
                .map((m) => (
                  <div
                    key={m.id}
                    style={{
                      background: '#0d0f1a',
                      border: '1px solid #1a1a2e',
                      borderRadius: 5,
                      padding: '8px 10px',
                      marginBottom: 4,
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                      }}
                    >
                      <div style={{ fontSize: 13, fontWeight: 700, flex: 1 }}>
                        {m.wrestlers?.filter(Boolean).map((w, i) => (
                          <span key={i}>
                            <span
                              style={{
                                color: w === m.winner ? '#ff8844' : '#666',
                              }}
                            >
                              {w === m.winner ? '⭐ ' : ''}
                              {w}
                            </span>
                            {i < m.wrestlers.filter(Boolean).length - 1 && (
                              <span style={{ color: '#333' }}> vs </span>
                            )}
                          </span>
                        ))}
                      </div>
                      {m.stars > 0 && (
                        <div
                          style={{
                            fontSize: 12,
                            color: '#f0b400',
                            flexShrink: 0,
                            marginLeft: 8,
                          }}
                        >
                          {m.stars}★
                        </div>
                      )}
                    </div>
                    <div style={{ fontSize: 10, color: '#444', marginTop: 2 }}>
                      {m.type}
                      {m.title
                        ? ` · 🏆 ${
                            allTitles.find((t) => t.id === m.title)?.name ||
                            m.title
                          }`
                        : ''}
                      {m.winner === 'Draw' ? ' · DRAW' : ''}
                      {m.notes ? ` · ${m.notes}` : ''}
                    </div>
                  </div>
                ))}
            </div>
          )}
        </div>
      )}

      {matchTab === 'ppv' && (
        <div>
          <div
            style={{
              display: 'flex',
              gap: 5,
              marginBottom: 12,
              flexWrap: 'wrap',
            }}
          >
            {allPPVs.map((p) => (
              <button
                key={p}
                className="btn"
                onClick={() => {
                  if (confirmDeletePPV === p) {
                    if (AEW_PPVS_CHECK(p)) {
                      setDeletedDefaultPPVs((prev) => new Set([...prev, p]));
                    } else {
                      deleteCustomPPV(p);
                    }
                    setConfirmDeletePPV(null);
                  } else {
                    setPpvName(p);
                  }
                }}
                style={{
                  background: ppvName === p ? '#e040c022' : '#0d0f1a',
                  color: ppvName === p ? '#e040c0' : '#555',
                  border: `1px solid ${
                    ppvName === p ? '#e040c044' : '#1a1a2e'
                  }`,
                  fontSize: 10,
                  padding: '5px 10px',
                }}
              >
                {p}
              </button>
            ))}
          </div>
          <button
            className="btn"
            onClick={() => setCreatePPVOpen((o) => !o)}
            style={{
              width: '100%',
              background: '#1a1a2e',
              color: '#888',
              border: '1px solid #252535',
              fontSize: 10,
              padding: '8px',
              marginBottom: createPPVOpen ? 8 : 10,
            }}
          >
            {createPPVOpen ? '▲ CANCEL' : '+ ADD CUSTOM PPV'}
          </button>
          {createPPVOpen && (
            <div
              style={{
                background: '#0d0f1a',
                border: '1px solid #1e6bff33',
                borderRadius: 7,
                padding: 10,
                marginBottom: 14,
                display: 'flex',
                gap: 6,
              }}
            >
              <input
                className="inp"
                placeholder="e.g. All In London..."
                value={newPPVName}
                onChange={(e) => setNewPPVName(e.target.value)}
                style={{ flex: 1 }}
              />
              <button
                className="btn"
                onClick={addCustomPPV}
                disabled={!newPPVName.trim()}
                style={{
                  background: newPPVName.trim() ? '#1e6bff' : '#1a1a2e',
                  color: newPPVName.trim() ? '#fff' : '#444',
                  border: 'none',
                  fontSize: 10,
                  padding: '6px 12px',
                  fontWeight: 900,
                  flexShrink: 0,
                }}
              >
                ADD
              </button>
            </div>
          )}
          {ppvName && (
            <>
              <div
                style={{
                  background: '#0d0f1a',
                  border: '1px solid #1e1e2e',
                  borderRadius: 8,
                  padding: 12,
                  marginBottom: 10,
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: 2,
                    color: '#666',
                    marginBottom: 10,
                  }}
                >
                  ADD MATCH
                </div>
                <div style={{ marginBottom: 8 }}>
                  <select
                    className="inp"
                    value={ppvSlot.type}
                    onChange={(e) => {
                      const type = e.target.value;
                      const slots = slotsForType(type) || 2;
                      setPpvSlot((p) => ({
                        ...p,
                        type,
                        wrestlers: Array(slots).fill(''),
                      }));
                    }}
                  >
                    {MATCH_TYPES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </div>
                {ppvSlot.type === 'Casino Battle Royale' ? (
                  <div
                    style={{
                      fontSize: 11,
                      color: '#555',
                      padding: '6px 0',
                      marginBottom: 6,
                    }}
                  >
                    Battle Royale — log winner after playing
                  </div>
                ) : (
                  <>
                    {ppvSlot.type === 'Tag Team' && (
                      <div style={{ marginBottom: 4 }}>
                        <div
                          style={{
                            fontSize: 9,
                            color: '#555',
                            letterSpacing: 2,
                            marginBottom: 4,
                          }}
                        >
                          TEAM A
                        </div>
                        <TagTeamPicker
                          stables={stables}
                          wrestlers={ppvSlot.wrestlers}
                          teamIdx={0}
                          accentColor="#e040c0"
                          onPickTeam={(m1, m2) =>
                            setPpvSlot((p) => ({
                              ...p,
                              wrestlers: [
                                m1,
                                m2,
                                p.wrestlers[2] || '',
                                p.wrestlers[3] || '',
                              ],
                            }))
                          }
                        />
                      </div>
                    )}
                    {ppvSlot.wrestlers.map((val, i) => (
                      <WrestlerPicker
                        key={i}
                        label={
                          ppvSlot.type === 'Tag Team'
                            ? i === 2
                              ? 'TEAM B'
                              : i === 3
                              ? null
                              : `Partner ${i + 1}`
                            : `WRESTLER ${i + 1}`
                        }
                        value={val}
                        onSelect={(name) =>
                          setPpvSlot((p) => ({
                            ...p,
                            wrestlers: p.wrestlers.map((v, j) =>
                              j === i ? name : v
                            ),
                          }))
                        }
                        accentColor="#e040c0"
                        {...PP}
                      />
                    ))}
                    {ppvSlot.type === 'Tag Team' && (
                      <div style={{ marginTop: 4, marginBottom: 4 }}>
                        <div
                          style={{
                            fontSize: 9,
                            color: '#555',
                            letterSpacing: 2,
                            marginBottom: 4,
                          }}
                        >
                          TEAM B
                        </div>
                        <TagTeamPicker
                          stables={stables}
                          wrestlers={ppvSlot.wrestlers}
                          teamIdx={1}
                          accentColor="#e040c0"
                          onPickTeam={(m1, m2) =>
                            setPpvSlot((p) => ({
                              ...p,
                              wrestlers: [
                                p.wrestlers[0] || '',
                                p.wrestlers[1] || '',
                                m1,
                                m2,
                              ],
                            }))
                          }
                        />
                      </div>
                    )}
                  </>
                )}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 6,
                    marginBottom: 6,
                  }}
                >
                  {/* Title on line — only show eligible titles for these wrestlers */}
                  <select
                    className="inp"
                    value={ppvSlot.title}
                    onChange={(e) =>
                      setPpvSlot((p) => ({ ...p, title: e.target.value }))
                    }
                  >
                    <option value="">No title</option>
                    {titlesForParticipants(ppvSlot.wrestlers).map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name}
                      </option>
                    ))}
                  </select>
                  <select
                    className="inp"
                    value={ppvSlot.contenderTitle || ''}
                    onChange={(e) =>
                      setPpvSlot((p) => ({
                        ...p,
                        contenderTitle: e.target.value,
                      }))
                    }
                  >
                    <option value="">No contendership</option>
                    {contenderTitlesFor(ppvSlot.type).map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} #1
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  className="btn"
                  onClick={addToPpvCard}
                  disabled={
                    ppvSlot.type !== 'Casino Battle Royale' &&
                    ppvSlot.wrestlers.filter(Boolean).length < 2
                  }
                  style={{
                    width: '100%',
                    background:
                      ppvSlot.type === 'Casino Battle Royale' ||
                      ppvSlot.wrestlers.filter(Boolean).length >= 2
                        ? '#e040c0'
                        : '#1a1a2e',
                    color:
                      ppvSlot.type === 'Casino Battle Royale' ||
                      ppvSlot.wrestlers.filter(Boolean).length >= 2
                        ? '#fff'
                        : '#444',
                    border: 'none',
                    fontSize: 11,
                    padding: '8px',
                    fontWeight: 900,
                  }}
                >
                  + ADD MATCH
                </button>
              </div>
              <div
                style={{
                  background: '#0d0f1a',
                  border: '1px solid #1e1e2e',
                  borderRadius: 8,
                  padding: 12,
                  marginBottom: 14,
                }}
              >
                <div
                  style={{
                    fontSize: 10,
                    letterSpacing: 2,
                    color: '#666',
                    marginBottom: 10,
                  }}
                >
                  ADD SEGMENT
                </div>
                <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                  {[
                    ['debut', 'DEBUT'],
                    ['return', 'RETURN FROM INJURY'],
                    ['other', 'OTHER'],
                  ].map(([v, l]) => (
                    <button
                      key={v}
                      className="btn"
                      onClick={() => setPpvSegType(v)}
                      style={{
                        flex: 1,
                        fontSize: 9,
                        padding: '5px 3px',
                        background: ppvSegType === v ? '#1e6bff' : '#1a1a2e',
                        color: ppvSegType === v ? '#fff' : '#555',
                        border: `1px solid ${
                          ppvSegType === v ? '#1e6bff' : '#252535'
                        }`,
                      }}
                    >
                      {l}
                    </button>
                  ))}
                </div>
                <WrestlerPicker
                  label="WRESTLER"
                  value={ppvSegWrestler}
                  onSelect={setPpvSegWrestler}
                  accentColor="#f0b400"
                  {...PP}
                />
                {ppvSegType === 'other' && (
                  <input
                    className="inp"
                    placeholder="Segment description..."
                    value={ppvSegName}
                    onChange={(e) => setPpvSegName(e.target.value)}
                    style={{ marginTop: 4, marginBottom: 6 }}
                  />
                )}
                <button
                  className="btn"
                  onClick={addSegmentToPpv}
                  disabled={!ppvSegWrestler}
                  style={{
                    width: '100%',
                    background: ppvSegWrestler ? '#f0b400' : '#1a1a2e',
                    color: ppvSegWrestler ? '#000' : '#444',
                    border: 'none',
                    fontSize: 11,
                    padding: '7px',
                    fontWeight: 900,
                    marginTop: 4,
                  }}
                >
                  + ADD SEGMENT
                </button>
              </div>
              {ppvCard.length > 0 && (
                <div>
                  <div
                    style={{
                      fontSize: 10,
                      letterSpacing: 3,
                      color: '#e040c0',
                      marginBottom: 8,
                      opacity: 0.7,
                    }}
                  >
                    {ppvName.toUpperCase()} · {ppvCard.length} ITEM
                    {ppvCard.length !== 1 ? 'S' : ''}
                  </div>
                  {ppvCard.map((m, i) => (
                    <div
                      key={m.id}
                      style={{
                        background: '#0d0f1a',
                        border: `1px solid ${
                          m.result !== null ? '#e040c044' : '#1a1a2e'
                        }`,
                        borderRadius: 6,
                        padding: '10px 12px',
                        marginBottom: 5,
                      }}
                    >
                      {m.segment ? (
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                          }}
                        >
                          <span style={{ fontSize: 14 }}>
                            {m.segType === 'debut'
                              ? '🆕'
                              : m.segType === 'return'
                              ? '💪'
                              : '🎤'}
                          </span>
                          <div style={{ flex: 1 }}>
                            <div
                              style={{
                                fontSize: 14,
                                fontWeight: 700,
                                color: '#f0b400',
                              }}
                            >
                              {m.wrestler}
                            </div>
                            <div style={{ fontSize: 10, color: '#555' }}>
                              {m.segType === 'debut'
                                ? 'DEBUT'
                                : m.segType === 'return'
                                ? 'RETURN FROM INJURY'
                                : m.segName || 'OTHER SEGMENT'}
                            </div>
                          </div>
                          <button
                            className="btn"
                            onClick={() =>
                              setPpvCard((p) => p.filter((x) => x.id !== m.id))
                            }
                            style={{
                              background: 'transparent',
                              color: '#ff444455',
                              border: '1px solid #ff444422',
                              fontSize: 9,
                              padding: '3px 6px',
                            }}
                          >
                            ✕
                          </button>
                        </div>
                      ) : (
                        <>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 6,
                              marginBottom: 6,
                            }}
                          >
                            <div style={{ flex: 1 }}>
                              <div
                                style={{
                                  fontSize: 10,
                                  color: '#555',
                                  marginBottom: 3,
                                }}
                              >
                                {m.notes || m.type}
                              </div>
                              {m.title && (
                                <div
                                  style={{
                                    fontSize: 10,
                                    color: '#f0b400',
                                    marginBottom: 2,
                                  }}
                                >
                                  🏆{' '}
                                  {allTitles.find((t) => t.id === m.title)
                                    ?.name || m.title}
                                </div>
                              )}
                              {m.contenderTitle && (
                                <div
                                  style={{
                                    fontSize: 10,
                                    color: '#a0a0cc',
                                    marginBottom: 2,
                                  }}
                                >
                                  C1 →{' '}
                                  {allTitles.find(
                                    (t) => t.id === m.contenderTitle
                                  )?.name || m.contenderTitle}
                                </div>
                              )}
                            </div>
                            <button
                              className="btn"
                              onClick={() =>
                                setPpvCard((p) =>
                                  p.filter((x) => x.id !== m.id)
                                )
                              }
                              style={{
                                background: 'transparent',
                                color: '#ff444455',
                                border: '1px solid #ff444422',
                                fontSize: 9,
                                padding: '3px 6px',
                                flexShrink: 0,
                              }}
                            >
                              ✕
                            </button>
                          </div>
                          <div style={{ marginBottom: 6 }}>
                            <StarRating
                              value={m.stars || 0}
                              onChange={(s) => setPpvItemStars(m.id, s)}
                            />
                          </div>
                          {m.type === 'Casino Battle Royale' ? (
                            <div style={{ marginBottom: 6 }}>
                              <div
                                style={{
                                  fontSize: 9,
                                  color: '#555',
                                  letterSpacing: 2,
                                  marginBottom: 4,
                                }}
                              >
                                BATTLE ROYALE WINNER
                              </div>
                              <WrestlerPicker
                                label={null}
                                value={m.cbrWinner || ''}
                                onSelect={(w) => setPpvCBRWinner(m.id, w)}
                                accentColor="#e040c0"
                                {...PP}
                              />
                            </div>
                          ) : (
                            <div
                              style={{
                                display: 'flex',
                                gap: 4,
                                flexWrap: 'wrap',
                              }}
                            >
                              {m.wrestlers.map((w, wi) => (
                                <button
                                  key={wi}
                                  className="btn"
                                  onClick={() =>
                                    setPpvItemResult(
                                      m.id,
                                      m.result === wi ? null : wi
                                    )
                                  }
                                  style={{
                                    flex: 1,
                                    minWidth: 60,
                                    fontSize: 10,
                                    padding: '6px 3px',
                                    fontWeight: 900,
                                    background:
                                      m.result === wi ? '#e040c0' : '#1a1a2e',
                                    color: m.result === wi ? '#fff' : '#777',
                                    border: `1px solid ${
                                      m.result === wi ? '#e040c0' : '#252535'
                                    }`,
                                  }}
                                >
                                  {w || 'TBD'}
                                </button>
                              ))}
                              <button
                                className="btn"
                                onClick={() =>
                                  setPpvItemResult(
                                    m.id,
                                    m.result === 'draw' ? null : 'draw'
                                  )
                                }
                                style={{
                                  flex: 1,
                                  minWidth: 50,
                                  fontSize: 9,
                                  padding: '6px 3px',
                                  background:
                                    m.result === 'draw' ? '#665500' : '#2a2200',
                                  color:
                                    m.result === 'draw' ? '#ffcc00' : '#ccaa44',
                                  border: `1px solid ${
                                    m.result === 'draw' ? '#665500' : '#4a4200'
                                  }`,
                                }}
                              >
                                DRAW
                              </button>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  ))}
                  <button
                    className="btn"
                    onClick={lockInPpv}
                    disabled={ppvCard.some(
                      (m) =>
                        !m.segment &&
                        (m.result === null ||
                          (m.wrestlers && m.wrestlers.includes('TBD')))
                    )}
                    style={{
                      width: '100%',
                      marginTop: 8,
                      background: !ppvCard.some(
                        (m) =>
                          !m.segment &&
                          (m.result === null ||
                            (m.wrestlers && m.wrestlers.includes('TBD')))
                      )
                        ? '#e040c0'
                        : '#1a1a2e',
                      color: !ppvCard.some(
                        (m) =>
                          !m.segment &&
                          (m.result === null ||
                            (m.wrestlers && m.wrestlers.includes('TBD')))
                      )
                        ? '#fff'
                        : '#444',
                      border: 'none',
                      fontSize: 13,
                      padding: '12px',
                      fontWeight: 900,
                    }}
                  >
                    {ppvCard.some((m) => !m.segment && m.result === null)
                      ? `${
                          ppvCard.filter((m) => !m.segment && m.result === null)
                            .length
                        } result(s) needed`
                      : `✓ LOCK IN ${ppvName.toUpperCase()}`}
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {matchTab === 'history' && (
        <div>
          <div
            style={{
              display: 'flex',
              gap: 5,
              marginBottom: 14,
              alignItems: 'center',
              flexWrap: 'wrap',
            }}
          >
            {[
              ['all', 'ALL'],
              ['dynamite', 'DYNAMITE'],
              ['rampage', 'RAMPAGE'],
              ['ppv', 'PPV'],
              ['owen', 'OWEN'],
              ['c2', 'C2'],
            ].map(([v, l]) => (
              <button
                key={v}
                className="btn"
                onClick={() => setHistFilter(v)}
                style={{
                  background: histFilter === v ? '#f0b400' : '#0d0f1a',
                  color: histFilter === v ? '#000' : '#444',
                  border: `1px solid ${
                    histFilter === v ? '#f0b400' : '#1a1a2e'
                  }`,
                  fontSize: 10,
                  padding: '5px 10px',
                }}
              >
                {l}
              </button>
            ))}
            <span style={{ marginLeft: 'auto', fontSize: 11, color: '#333' }}>
              {matchLog.length} logged
            </span>
          </div>
          {filteredShows.length === 0 && (
            <div
              style={{
                color: '#333',
                textAlign: 'center',
                padding: '40px 0',
                fontSize: 13,
              }}
            >
              No matches logged yet
            </div>
          )}
          {filteredShows.map((show) => {
            const showMatches = grouped[show];
            const isPpv = showMatches[0].showType === 'ppv';
            const isRampage = showMatches[0].showType === 'rampage';
            const isOwen = showMatches[0].showType === 'owen';
            const isC2 = showMatches[0].showType === 'c2';
            const isExpanded = expandShow[show] !== false;
            const avgStars =
              showMatches.filter((m) => m.stars > 0).length > 0
                ? (
                    showMatches
                      .filter((m) => m.stars > 0)
                      .reduce((s, m) => s + m.stars, 0) /
                    showMatches.filter((m) => m.stars > 0).length
                  ).toFixed(1)
                : null;
            const borderColor = isPpv
              ? '#e040c033'
              : isRampage
              ? '#ff884433'
              : isOwen
              ? '#9a9aaa33'
              : isC2
              ? '#f0b40033'
              : '#1a1a2e';
            const bgColor = isPpv
              ? '#e040c008'
              : isRampage
              ? '#ff884408'
              : isOwen
              ? '#9a9aaa08'
              : isC2
              ? '#f0b40008'
              : 'transparent';
            const textColor = isPpv
              ? '#e040c0'
              : isRampage
              ? '#ff8844'
              : isOwen
              ? '#c0c0e0'
              : isC2
              ? '#f0b400'
              : '#7eb8ff';
            const icon = isPpv
              ? '🎪'
              : isRampage
              ? '🔥'
              : isOwen
              ? '💜'
              : isC2
              ? '🏆'
              : '⚡';
            return (
              <div
                key={show}
                style={{
                  background: '#0d0f1a',
                  border: `1px solid ${borderColor}`,
                  borderRadius: 8,
                  marginBottom: 8,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    padding: '10px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    background: bgColor,
                  }}
                >
                  <div
                    onClick={() =>
                      setExpandShow((p) => ({ ...p, [show]: !isExpanded }))
                    }
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      flex: 1,
                      cursor: 'pointer',
                    }}
                  >
                    <span style={{ fontSize: 14 }}>{icon}</span>
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 700,
                          color: textColor,
                        }}
                      >
                        {show}
                      </div>
                      <div style={{ fontSize: 10, color: '#444' }}>
                        {showMatches.length} item
                        {showMatches.length > 1 ? 's' : ''} ·{' '}
                        {showMatches[0].date}
                        {avgStars ? ` · avg ${avgStars}★` : ''}
                      </div>
                    </div>
                    <span style={{ fontSize: 11, color: '#333' }}>
                      {isExpanded ? '▲' : '▼'}
                    </span>
                  </div>
                  <button
                    className="btn"
                    onClick={() => deleteShowFromLog(show)}
                    style={{
                      background: 'transparent',
                      color: '#ff444455',
                      border: '1px solid #ff444422',
                      fontSize: 10,
                      padding: '4px 7px',
                      flexShrink: 0,
                    }}
                  >
                    ✕
                  </button>
                </div>
                {isExpanded && (
                  <div style={{ borderTop: '1px solid #14141e' }}>
                    {showMatches.map((m, i) => (
                      <div
                        key={m.id}
                        style={{
                          padding: '8px 12px',
                          borderBottom:
                            i < showMatches.length - 1
                              ? '1px solid #14141e'
                              : 'none',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 8,
                        }}
                      >
                        <div style={{ flex: 1 }}>
                          {m.segment ? (
                            <div
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 6,
                              }}
                            >
                              <span>
                                {m.segType === 'debut'
                                  ? '🆕'
                                  : m.segType === 'return'
                                  ? '💪'
                                  : '🎤'}
                              </span>
                              <div>
                                <span
                                  style={{
                                    fontSize: 13,
                                    color: '#f0b400',
                                    fontWeight: 700,
                                  }}
                                >
                                  {m.wrestler}
                                </span>
                                <span
                                  style={{
                                    fontSize: 10,
                                    color: '#555',
                                    marginLeft: 6,
                                  }}
                                >
                                  {m.segType === 'debut'
                                    ? 'Debut'
                                    : m.segType === 'return'
                                    ? 'Return'
                                    : m.segName || 'Segment'}
                                </span>
                              </div>
                            </div>
                          ) : (
                            <>
                              <div
                                style={{
                                  fontSize: 13,
                                  fontWeight: 700,
                                  marginBottom: 2,
                                }}
                              >
                                {m.wrestlers?.filter(Boolean).map((w, wi) => (
                                  <span key={wi}>
                                    <span
                                      style={{
                                        color:
                                          w === m.winner ? textColor : '#555',
                                      }}
                                    >
                                      {w === m.winner ? '⭐ ' : ''}
                                      {w}
                                    </span>
                                    {wi <
                                      (m.wrestlers?.filter(Boolean).length ||
                                        0) -
                                        1 && (
                                      <span style={{ color: '#333' }}>
                                        {' '}
                                        vs{' '}
                                      </span>
                                    )}
                                  </span>
                                ))}
                                {m.type === 'Casino Battle Royale' && (
                                  <span style={{ color: textColor }}>
                                    ⭐ {m.winner}
                                  </span>
                                )}
                              </div>
                              <div style={{ fontSize: 10, color: '#444' }}>
                                {m.type}
                                {m.title
                                  ? ` · 🏆 ${
                                      allTitles.find((t) => t.id === m.title)
                                        ?.name || m.title
                                    }`
                                  : ''}
                                {m.winner === 'Draw' ? ' · DRAW' : ''}
                                {m.stars > 0 ? ` · ${m.stars}★` : ''}
                                {m.notes ? ` · ${m.notes}` : ''}
                              </div>
                            </>
                          )}
                        </div>
                        <button
                          className="btn"
                          onClick={() => deleteMatchFromLog(m.id)}
                          style={{
                            background: 'transparent',
                            color: '#ff444422',
                            border: 'none',
                            fontSize: 10,
                            padding: '2px 5px',
                            flexShrink: 0,
                          }}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// Helper used in PPV tab — not imported
function AEW_PPVS_CHECK(p) {
  const defaults = [
    'Revolution',
    'Dynasty',
    'Double or Nothing',
    'Forbidden Door',
    'All In',
    'All Out',
    'WrestleDream',
    'Full Gear',
    'Worlds End',
  ];
  return defaults.includes(p);
}
