import { useRef } from 'react';

export function ScrapbookPage({ scrapbook, setScrapbook }) {
  return (
    <div className="fi">
      <div
        style={{
          fontSize: 9,
          letterSpacing: 3,
          color: '#555',
          marginBottom: 10,
        }}
      >
        SCRAPBOOK — NOTES & IDEAS
      </div>
      <textarea
        className="inp"
        value={scrapbook}
        onChange={(e) => setScrapbook(e.target.value)}
        placeholder="Jot down anything... feuds, storyline ideas, title plans, match notes..."
        style={{
          minHeight: 400,
          lineHeight: 1.6,
          fontSize: 13,
          resize: 'vertical',
        }}
      />
      <div
        style={{
          fontSize: 9,
          color: '#2a2a3a',
          marginTop: 6,
          textAlign: 'right',
        }}
      >
        {scrapbook.length} characters
      </div>
    </div>
  );
}

export function DataPage({
  doExport,
  doImport,
  exportText,
  importText,
  setImportText,
  importStatus,
  exportTextRef,
  confirmReset,
  setConfirmReset,
  hardReset,
}) {
  return (
    <div className="fi">
      <div
        style={{
          fontSize: 9,
          letterSpacing: 3,
          color: '#555',
          marginBottom: 16,
        }}
      >
        DATA — BACKUP & TRANSFER
      </div>

      {/* Export */}
      <div
        style={{
          background: '#0d0f1a',
          border: '1px solid #1e1e2e',
          borderRadius: 8,
          padding: 14,
          marginBottom: 14,
        }}
      >
        <div
          style={{
            fontSize: 9,
            letterSpacing: 3,
            color: '#66cc88',
            marginBottom: 6,
          }}
        >
          📤 EXPORT
        </div>
        <div
          style={{
            fontSize: 11,
            color: '#666',
            marginBottom: 10,
            lineHeight: 1.5,
          }}
        >
          Generate a save code. Copy it and paste it on another device to
          transfer your data.
        </div>
        <button
          className="btn"
          onClick={doExport}
          style={{
            width: '100%',
            background: '#1a3a1a',
            color: '#66cc88',
            border: '1px solid #2a5a2a',
            fontSize: 11,
            padding: '10px',
            fontWeight: 900,
            marginBottom: exportText ? 10 : 0,
          }}
        >
          {importStatus === 'copied'
            ? '✓ COPIED TO CLIPBOARD'
            : 'GENERATE & COPY SAVE CODE'}
        </button>
        {exportText && (
          <>
            <textarea
              ref={exportTextRef}
              className="inp"
              readOnly
              value={exportText}
              style={{
                minHeight: 80,
                fontSize: 10,
                lineHeight: 1.4,
                marginBottom: 6,
                color: '#555',
              }}
              onFocus={(e) => e.target.select()}
            />
            <div
              style={{
                fontSize: 9,
                color: importStatus === 'select' ? '#f0b400' : '#444',
                textAlign: 'center',
              }}
            >
              {importStatus === 'select'
                ? 'Text selected — tap or press Ctrl+C to copy'
                : importStatus === 'copied'
                ? '✓ Copied to clipboard'
                : 'Tap the box to select all, then copy'}
            </div>
          </>
        )}
      </div>

      {/* Import */}
      <div
        style={{
          background: '#0d0f1a',
          border: '1px solid #1e1e2e',
          borderRadius: 8,
          padding: 14,
          marginBottom: 14,
        }}
      >
        <div
          style={{
            fontSize: 9,
            letterSpacing: 3,
            color: '#7eb8ff',
            marginBottom: 6,
          }}
        >
          📥 IMPORT
        </div>
        <div
          style={{
            fontSize: 11,
            color: '#666',
            marginBottom: 10,
            lineHeight: 1.5,
          }}
        >
          Paste a save code from another device to load that data here.
        </div>
        <textarea
          className="inp"
          value={importText}
          onChange={(e) => setImportText(e.target.value)}
          placeholder="Paste save code here..."
          style={{
            minHeight: 60,
            fontSize: 10,
            lineHeight: 1.4,
            marginBottom: 8,
          }}
        />
        <button
          className="btn"
          onClick={doImport}
          disabled={!importText.trim()}
          style={{
            width: '100%',
            background: importText.trim() ? '#1a2a3a' : '#1a1a2e',
            color: importText.trim() ? '#7eb8ff' : '#444',
            border: `1px solid ${importText.trim() ? '#2a3a5a' : '#252535'}`,
            fontSize: 11,
            padding: '10px',
            fontWeight: 900,
          }}
        >
          LOAD SAVE CODE
        </button>
        {importStatus === '✓ Imported successfully' && (
          <div
            style={{
              fontSize: 11,
              color: '#66cc88',
              textAlign: 'center',
              marginTop: 8,
            }}
          >
            ✓ Data loaded successfully
          </div>
        )}
        {importStatus === '✗ Invalid data' && (
          <div
            style={{
              fontSize: 11,
              color: '#cc5555',
              textAlign: 'center',
              marginTop: 8,
            }}
          >
            ✕ Invalid code — check you copied it fully
          </div>
        )}
      </div>

      {/* Reset */}
      <div
        style={{
          background: '#0d0f1a',
          border: '1px solid #3a1a1a',
          borderRadius: 8,
          padding: 14,
        }}
      >
        <div
          style={{
            fontSize: 9,
            letterSpacing: 3,
            color: '#cc5555',
            marginBottom: 6,
          }}
        >
          ⚠ RESET ALL DATA
        </div>
        <div
          style={{
            fontSize: 11,
            color: '#666',
            marginBottom: 12,
            lineHeight: 1.5,
          }}
        >
          Wipes everything and returns to default state. This cannot be undone.
        </div>
        {!confirmReset ? (
          <button
            className="btn"
            onClick={() => setConfirmReset(true)}
            style={{
              width: '100%',
              background: '#2a0a0a',
              color: '#ff5555',
              border: '1px solid #5a1a1a',
              fontSize: 11,
              padding: '10px',
              fontWeight: 900,
            }}
          >
            RESET ALL DATA
          </button>
        ) : (
          <div>
            <div
              style={{
                fontSize: 12,
                color: '#ff8888',
                textAlign: 'center',
                marginBottom: 10,
                fontWeight: 700,
              }}
            >
              Are you sure? This will wipe all matches, titles, and roster data.
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                className="btn"
                onClick={hardReset}
                style={{
                  flex: 1,
                  background: '#3a0a0a',
                  color: '#ff4444',
                  border: '1px solid #6a2a2a',
                  fontSize: 12,
                  padding: '11px',
                  fontWeight: 900,
                }}
              >
                YES, RESET EVERYTHING
              </button>
              <button
                className="btn"
                onClick={() => setConfirmReset(false)}
                style={{
                  flex: 1,
                  background: '#1a1a2e',
                  color: '#888',
                  border: '1px solid #252535',
                  fontSize: 12,
                  padding: '11px',
                  fontWeight: 900,
                }}
              >
                CANCEL
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
