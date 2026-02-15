import { useState, useRef, useCallback } from "react";
import { COUNTIES, REGIONS } from "./data/counties";
import { searchEvents } from "./services/eventSearch";
import { formatDateRange } from "./utils/prompts";
import "./styles/app.css";

export default function App() {
  const [selectedCounty, setSelectedCounty] = useState(null);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem("chronicle_api_key") || "");
  const [showApiKey, setShowApiKey] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState("");
  const [calendarData, setCalendarData] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const outputRef = useRef(null);

  const handleApiKeyChange = (e) => {
    const key = e.target.value;
    setApiKey(key);
    localStorage.setItem("chronicle_api_key", key);
  };

  const handleRun = useCallback(async () => {
    if (!selectedCounty || !apiKey) return;

    setLoading(true);
    setError(null);
    setCalendarData(null);

    try {
      const result = await searchEvents(selectedCounty, apiKey, setProgress);

      if (result.parsed && result.parsed.events) {
        setCalendarData({
          county: selectedCounty.name,
          region: selectedCounty.region,
          dateRange: formatDateRange(),
          days: result.parsed.events,
          notes: result.parsed.notes || "",
          rawResponse: result.rawText,
        });
      } else {
        setCalendarData({
          county: selectedCounty.name,
          region: selectedCounty.region,
          dateRange: formatDateRange(),
          days: [],
          notes: "",
          rawResponse: result.rawText,
        });
      }
    } catch (err) {
      console.error("Error:", err);
      setError(err.message || "An error occurred while searching for events.");
    } finally {
      setLoading(false);
      setProgress("");
    }
  }, [selectedCounty, apiKey]);

  const handleCopy = () => {
    if (outputRef.current) {
      const range = document.createRange();
      range.selectNodeContents(outputRef.current);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      document.execCommand("copy");
      selection.removeAllRanges();
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="header-inner">
          <div className="header-brand">Chronicle Illinois</div>
          <h1 className="header-title">What's Happening This Week</h1>
          <p className="header-subtitle">7-Day Community Event Calendar Generator</p>
        </div>
      </header>

      {/* Controls */}
      <div className="container">
        <div className="controls-card">
          {/* API Key */}
          <div className="control-section">
            <label className="control-label">API Key</label>
            <div className="api-key-row">
              <input
                type={showApiKey ? "text" : "password"}
                value={apiKey}
                onChange={handleApiKeyChange}
                placeholder="sk-ant-..."
                className="input api-key-input"
              />
              <button
                onClick={() => setShowApiKey(!showApiKey)}
                className="btn btn-secondary btn-small"
              >
                {showApiKey ? "Hide" : "Show"}
              </button>
            </div>
            <div className="hint">
              Your Anthropic API key. Stored locally in your browser only.
            </div>
          </div>

          {/* County Selector */}
          <div className="control-section">
            <label className="control-label">Select Your County</label>
            <div className="run-row">
              <div className="select-wrapper">
                <select
                  value={selectedCounty ? selectedCounty.name : ""}
                  onChange={(e) => {
                    const county = COUNTIES.find((c) => c.name === e.target.value);
                    setSelectedCounty(county || null);
                  }}
                  className="input select-input"
                >
                  <option value="">— Choose a county —</option>
                  {REGIONS.map((region) => (
                    <optgroup key={region} label={region}>
                      {COUNTIES.filter((c) => c.region === region).map((county) => (
                        <option key={county.name} value={county.name}>
                          {county.name}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </div>
              <button
                onClick={handleRun}
                disabled={!selectedCounty || !apiKey || loading}
                className="btn btn-primary"
              >
                {loading && <span className="spinner" />}
                {loading ? "Searching..." : "Generate Calendar"}
              </button>
            </div>
          </div>

          {selectedCounty && (
            <div className="county-info fade-in">
              <strong>{selectedCounty.region}</strong> · Key cities: {selectedCounty.cities}
            </div>
          )}

          {progress && (
            <div className="progress-bar fade-in">
              <span className="pulse-dot">●</span>
              {progress}
            </div>
          )}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="container">
          <div className="error-box">
            <strong>Error:</strong> {error}
          </div>
        </div>
      )}

      {/* Calendar Output */}
      {calendarData && (
        <div className="container output-container fade-in">
          <div className="output-toolbar">
            <div className="output-meta">
              Generated {new Date().toLocaleTimeString()} · Review and edit before publishing
            </div>
            <button onClick={handleCopy} className={`btn ${copied ? "btn-success" : "btn-dark"} btn-small`}>
              {copied ? "✓ Copied!" : "Copy All"}
            </button>
          </div>

          <div ref={outputRef} className="document">
            {/* Document Header */}
            <div className="doc-header">
              <div className="doc-brand">Chronicle Illinois · What's Happening This Week</div>
              <h2 className="doc-county">{calendarData.county}</h2>
              <div className="doc-date-range">{calendarData.dateRange}</div>
            </div>

            {/* Events by Day */}
            {calendarData.days && calendarData.days.length > 0 ? (
              calendarData.days.map((day, dayIdx) => (
                <div key={dayIdx} className="day-section">
                  <h3 className="day-heading">{day.day}</h3>

                  {day.events && day.events.length > 0 ? (
                    day.events.map((event, evIdx) => (
                      <div
                        key={evIdx}
                        className={`event-card ${event.confidence === "medium" ? "event-verify" : ""}`}
                      >
                        <div className="event-name">
                          {event.name}
                          {event.confidence === "medium" && (
                            <span className="verify-badge">VERIFY</span>
                          )}
                        </div>
                        <div className="event-meta">
                          {event.time && <span>{event.time} · </span>}
                          {event.venue && <span>{event.venue}</span>}
                          {event.city && <span>, {event.city}</span>}
                        </div>
                        {event.description && (
                          <div className="event-description">{event.description}</div>
                        )}
                        {event.source && (
                          <div className="event-source">
                            Source:{" "}
                            <a href={event.source} target="_blank" rel="noopener noreferrer">
                              {event.source}
                            </a>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="no-events">
                      No events found for this day — consider checking local Facebook groups and community boards.
                    </div>
                  )}
                </div>
              ))
            ) : calendarData.rawResponse ? (
              <div>
                <div className="raw-notice">
                  Results returned in text format. You can copy and edit this directly:
                </div>
                <div className="raw-text">{calendarData.rawResponse}</div>
              </div>
            ) : (
              <div className="empty-results">
                No events found. Try searching again or check local event sources directly.
              </div>
            )}

            {/* Notes */}
            {calendarData.notes && (
              <div className="editor-notes">
                <div className="editor-notes-label">Editor's Notes</div>
                <div className="editor-notes-text">{calendarData.notes}</div>
              </div>
            )}

            {/* Footer */}
            <div className="doc-footer">
              <span>Generated by Chronicle Illinois Event Calendar Tool</span>
              <span>Review all details before publishing</span>
            </div>
          </div>
        </div>
      )}

      {/* Empty State */}
      {!calendarData && !loading && !error && (
        <div className="container empty-state">
          <div className="empty-icon">📅</div>
          <div className="empty-text">
            Select a county above and hit <strong>Generate Calendar</strong> to search for events
            happening this week. Results will appear here in a copy-paste ready format.
          </div>
        </div>
      )}
    </div>
  );
}
