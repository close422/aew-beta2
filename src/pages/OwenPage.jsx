import { WrestlerPicker, StarRating, NotesInput } from '../components';

function MatchBox({
  label,
  w1,
  w2,
  result,
  onResult,
  onW1,
  onW2,
  stars,
  notes,
  onStars,
  onNotes,
  onLog,
  logged,
  acColor,
  genderFilter,
  PP,
}) {
  return (
    <div
      style={{
        background: result ? `${acColor}0a` : '#0d0f1a',
        border: `1px solid ${result ? acColor + '44' : '#1a1a2e'}`,
        borderRadius: 7,
        padding: '10px 12px',
        marginBottom: 8,
      }}
    >
      {label && (
        <div
          style={{
            fontSize: 9,
            color: '#555',
            letterSpacing: 2,
            marginBottom: 8,
          }}
        >
          {label}
        </div>
      )}
      {onW1 ? (
        <>
          <WrestlerPicker
            label="W1"
            value={w1}
            onSelect={(v) => onW1(v)}
            accentColor={acColor}
            gender={genderFilter}
            {...PP}
          />
          <WrestlerPicker
            label="W2"
            value={w2}
            onSelect={(v) => onW2(v)}
            accentColor={acColor}
            gender={genderFilter}
            {...PP}
          />
        </>
      ) : (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 8,
          }}
        >
          <span
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: result === 'w1' ? '#fff' : w1 ? '#aaa' : '#333',
            }}
          >
            {result === 'w1' ? '⭐ ' : ''}
            {w1 || 'TBD'}
          </span>
          <span style={{ fontSize: 10, color: '#333' }}>vs</span>
          <span
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: result === 'w2' ? '#fff' : w2 ? '#aaa' : '#333',
              textAlign: 'right',
            }}
          >
            {result === 'w2' ? '⭐ ' : ''}
            {w2 || 'TBD'}
          </span>
        </div>
      )}
      {w1 && w2 && onResult && (
        <div style={{ display: 'flex', gap: 5, marginBottom: 8 }}>
          <button
            className="btn"
            onClick={() => onResult(result === 'w1' ? null : 'w1')}
            style={{
              flex: 1,
              fontSize: 11,
              padding: '6px 4px',
              lineHeight: 1.2,
              wordBreak: 'break-word',
              fontWeight: 900,
              background: result === 'w1' ? acColor : '#1a1a2e',
              color: result === 'w1' ? '#fff' : '#555',
              border: `1px solid ${result === 'w1' ? acColor : '#252535'}`,
            }}
          >
            {w1}
          </button>
          <button
            className="btn"
            onClick={() => onResult(result === 'w2' ? null : 'w2')}
            style={{
              flex: 1,
              fontSize: 11,
              padding: '6px 4px',
              lineHeight: 1.2,
              wordBreak: 'break-word',
              fontWeight: 900,
              background: result === 'w2' ? acColor : '#1a1a2e',
              color: result === 'w2' ? '#fff' : '#555',
              border: `1px solid ${result === 'w2' ? acColor : '#252535'}`,
            }}
          >
            {w2}
          </button>
        </div>
      )}
      {w1 && w2 && onStars && (
        <>
          <StarRating value={stars || 0} onChange={onStars} />
          <NotesInput value={notes || ''} onChange={onNotes} />
          {result && onLog && (
            <button
              className="btn"
              onClick={onLog}
              style={{
                width: '100%',
                marginTop: 6,
                background: logged ? '#1a2a1a' : acColor,
                color: logged ? '#55cc88' : '#fff',
                border: 'none',
                fontSize: 10,
                padding: '6px',
                fontWeight: 900,
              }}
            >
              {logged ? '✓ LOGGED' : 'LOG MATCH'}
            </button>
          )}
        </>
      )}
    </div>
  );
}

export default function OwenPage({
  owenTab,
  setOwenTab,
  getOwen,
  resetOwen,
  setOwenQFWrestler,
  setOwenQFResult,
  setOwenQFField,
  setOwenSFResult,
  setOwenSFField,
  setOwenFinalResult,
  setOwenFinalField,
  logOwenMatch,
  owenPPV,
  setOwenPPV,
  allPPVs,
  setPpvName,
  setPpvCard,
  setPage,
  setMatchTab,
  getSFWinner,
  getQFWinner,
  PP,
}) {
  const bracket = getOwen();
  const pink = '#e040c0';
  const silver = '#9a9aaa';
  const accentColor = owenTab === 'mens' ? silver : pink;
  const genderFilter = owenTab === 'mens' ? 'M' : 'F';
  const sf1w1 = getQFWinner(bracket, 0);
  const sf1w2 = getQFWinner(bracket, 1);
  const sf2w1 = getQFWinner(bracket, 2);
  const sf2w2 = getQFWinner(bracket, 3);
  const finW1 = getSFWinner(bracket, 0);
  const finW2 = getSFWinner(bracket, 1);
  const champion = bracket.final.logged_winner;
  const allSFsLogged = bracket.sf.every((s) => s.logged);

  return (
    <div className="fi">
      <div
        style={{
          display: 'flex',
          gap: 6,
          marginBottom: 16,
          alignItems: 'center',
        }}
      >
        <button
          className="btn"
          onClick={() => setOwenTab('mens')}
          style={{
            background: owenTab === 'mens' ? '#1a1a2a' : '#0d0f1a',
            color: owenTab === 'mens' ? '#c0c0e0' : '#444',
            border: `1px solid ${owenTab === 'mens' ? '#9a9aaa44' : '#1a1a2e'}`,
            fontSize: 11,
            padding: '6px 14px',
          }}
        >
          🖤 MEN'S
        </button>
        <button
          className="btn"
          onClick={() => setOwenTab('womens')}
          style={{
            background: owenTab === 'womens' ? '#1a0a1a' : '#0d0f1a',
            color: owenTab === 'womens' ? '#e040c0' : '#444',
            border: `1px solid ${
              owenTab === 'womens' ? '#e040c044' : '#1a1a2e'
            }`,
            fontSize: 11,
            padding: '6px 14px',
          }}
        >
          💜 WOMEN'S
        </button>
        <button
          className="btn"
          onClick={resetOwen}
          style={{
            marginLeft: 'auto',
            background: '#1a0a0a',
            color: '#ff5555',
            border: '1px solid #3a1a1a',
            fontSize: 10,
            padding: '6px 10px',
          }}
        >
          ↺ RESET
        </button>
      </div>
      <div
        style={{
          fontSize: 10,
          letterSpacing: 3,
          color: accentColor,
          marginBottom: 14,
          opacity: 0.7,
        }}
      >
        OWEN HART CUP · {owenTab === 'mens' ? "MEN'S" : "WOMEN'S"} · SINGLE
        ELIMINATION
      </div>

      <div
        style={{
          fontSize: 10,
          letterSpacing: 3,
          color: '#555',
          marginBottom: 8,
        }}
      >
        QUARTER-FINALS
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 8,
          marginBottom: 16,
        }}
      >
        {bracket.qf.map((m, i) => (
          <MatchBox
            key={m.id}
            label={`QF ${i + 1}`}
            w1={m.w1}
            w2={m.w2}
            result={m.result}
            stars={m.stars}
            notes={m.notes}
            logged={m.logged}
            onW1={(v) => setOwenQFWrestler(i, 'w1', v)}
            onW2={(v) => setOwenQFWrestler(i, 'w2', v)}
            onResult={(r) => setOwenQFResult(i, r)}
            onStars={(s) => setOwenQFField(i, 'stars', s)}
            onNotes={(n) => setOwenQFField(i, 'notes', n)}
            onLog={() => {
              logOwenMatch(
                owenTab,
                `QF ${i + 1}`,
                m.w1,
                m.w2,
                m.result,
                m.stars,
                m.notes
              );
              setOwenQFField(i, 'logged', true);
            }}
            acColor={accentColor}
            genderFilter={genderFilter}
            PP={PP}
          />
        ))}
      </div>

      <div
        style={{
          fontSize: 10,
          letterSpacing: 3,
          color: '#555',
          marginBottom: 8,
        }}
      >
        SEMI-FINALS
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 8,
          marginBottom: 16,
        }}
      >
        {[0, 1].map((i) => {
          const w1 = i === 0 ? sf1w1 : sf2w1;
          const w2 = i === 0 ? sf1w2 : sf2w2;
          const sf = bracket.sf[i];
          return (
            <MatchBox
              key={i}
              label={`SF ${i + 1}`}
              w1={w1 || ''}
              w2={w2 || ''}
              result={sf.result}
              stars={sf.stars}
              notes={sf.notes}
              logged={sf.logged}
              onResult={w1 && w2 ? (r) => setOwenSFResult(i, r) : null}
              onStars={w1 && w2 ? (s) => setOwenSFField(i, 'stars', s) : null}
              onNotes={w1 && w2 ? (n) => setOwenSFField(i, 'notes', n) : null}
              onLog={
                w1 && w2 && sf.result
                  ? () => {
                      logOwenMatch(
                        owenTab,
                        `SF ${i + 1}`,
                        w1,
                        w2,
                        sf.result,
                        sf.stars,
                        sf.notes
                      );
                      setOwenSFField(i, 'logged', true);
                    }
                  : null
              }
              acColor={accentColor}
              genderFilter={genderFilter}
              PP={PP}
            />
          );
        })}
      </div>

      <div
        style={{
          fontSize: 10,
          letterSpacing: 3,
          color: accentColor,
          marginBottom: 8,
          opacity: 0.8,
        }}
      >
        FINAL — DOUBLE OR NOTHING
      </div>

      {/* Final PPV button — shown when both SFs are logged and final not yet sent */}
      {allSFsLogged && finW1 && finW2 && !bracket.final.logged && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            marginBottom: 10,
            background: '#0d0f1a',
            border: `1px solid ${accentColor}44`,
            borderRadius: 6,
            padding: '10px 12px',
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
            value={owenPPV}
            onChange={(e) => setOwenPPV(e.target.value)}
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
              const ppv = owenPPV || allPPVs[0];
              const slot = {
                id: Date.now(),
                wrestlers: [finW1, finW2],
                type: 'Singles',
                title: '',
                contenderTitle: '',
                notes: `Owen Hart Cup Final (${owenTab})`,
                stars: 0,
                result: null,
                cbrWinner: '',
                owenTab,
                owenRound: 'final',
              };
              setPpvName(ppv);
              setPpvCard([slot]);
              setPage('matches');
              setMatchTab('ppv');
            }}
            style={{
              background: accentColor,
              color: owenTab === 'mens' ? '#000' : '#fff',
              border: 'none',
              fontSize: 10,
              padding: '7px 12px',
              fontWeight: 900,
              flexShrink: 0,
              letterSpacing: 1,
              whiteSpace: 'nowrap',
            }}
          >
            📋 SEND FINAL TO PPV
          </button>
        </div>
      )}

      {/* Final display box — read-only, no log button */}
      <MatchBox
        label={null}
        w1={finW1 || ''}
        w2={finW2 || ''}
        result={bracket.final.result}
        stars={bracket.final.stars}
        notes={bracket.final.notes}
        logged={bracket.final.logged}
        onResult={null}
        onStars={null}
        onNotes={null}
        onLog={null}
        acColor={accentColor}
        genderFilter={genderFilter}
        PP={PP}
      />

      {champion && (
        <div
          style={{
            marginTop: 16,
            background: `linear-gradient(135deg,${
              owenTab === 'mens' ? '#1a1a2a' : '#1a0a1a'
            },#0a0a14)`,
            border: `2px solid ${accentColor}`,
            borderRadius: 10,
            padding: '20px 14px',
            textAlign: 'center',
          }}
        >
          <div style={{ fontSize: 20, marginBottom: 5 }}>
            {owenTab === 'mens' ? '🖤' : '💜'}
          </div>
          <div
            style={{
              fontSize: 10,
              letterSpacing: 4,
              color: accentColor,
              opacity: 0.8,
              marginBottom: 4,
            }}
          >
            {owenTab === 'mens' ? "MEN'S" : "WOMEN'S"} OWEN HART CUP WINNER
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 900,
              color: accentColor,
              letterSpacing: 2,
            }}
          >
            {champion}
          </div>
          <div style={{ fontSize: 11, color: '#444', marginTop: 6 }}>
            #1 Contender — {owenTab === 'mens' ? 'AEW World' : "Women's World"}{' '}
            Championship
          </div>
        </div>
      )}
    </div>
  );
}
