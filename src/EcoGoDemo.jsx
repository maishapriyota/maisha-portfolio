
import { useState } from "react";
import "./EcoGoDemo.css";

const initialProducts = [
  { code: "20002819", name: "Cream Cheese Classic", co2: "0.78 kg CO₂" },
  { code: "20002820", name: "Sample product", co2: "0.32 kg CO₂" },
];

const screens = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "scan", label: "Scan", icon: "▦" },
  { id: "milestones", label: "Milestones", icon: "♧" },
  { id: "impact", label: "Impact", icon: "↗" },
];

function EcoGoDemo() {
  const [activeScreen, setActiveScreen] = useState("home");
  const [productCode, setProductCode] = useState("20002819");
  const [searchResult, setSearchResult] = useState(initialProducts[0]);
  const [scanHistory, setScanHistory] = useState([
    "Cream Cheese Classic",
    "Everyday product",
    "Reusable item",
  ]);
  const [message, setMessage] = useState("");

  const handleSearch = () => {
    const found = initialProducts.find(
      (product) => product.code === productCode.trim()
    );

    setSearchResult(found || null);
    setMessage(
      found
        ? "Product found. You can add it to your scanned items."
        : "No demo product found for this code. Try 20002819."
    );
  };

  const handleAddProduct = () => {
    if (!searchResult) return;

    setScanHistory((current) => [
      searchResult.name,
      ...current,
    ]);
    setMessage(`${searchResult.name} added to your demo scan history.`);
  };

  return (
    <section className="ecogo-app" id="ecogo-demo">
      <div className="ecogo-intro">
        <p className="ecogo-eyebrow">PROJECT INTERACTIVE</p>
        <h2>Meet EcoGo.</h2>
        <p>
          A closer look at the sustainability platform I helped build.
          Explore its dashboard, product search, milestones and impact views.
        </p>
      </div>

      <div className="ecogo-phone">
        <header className="ecogo-phone-header">
          <div className="ecogo-status">
            <span>9:41</span>
            <span>● ● ▰</span>
          </div>
          <div className="ecogo-brand">
            <span className="ecogo-leaf">♧</span>
            <span>EcoGo</span>
            <span className="ecogo-demo-tag">DEMO</span>
          </div>
        </header>

        <main className="ecogo-screen">
          {activeScreen === "home" && (
            <div className="ecogo-page">
              <div className="ecogo-page-heading">
                <div>
                  <span className="ecogo-kicker">YOUR OVERVIEW</span>
                  <h3>Eco Summary</h3>
                  <p className="ecogo-muted">Your sustainability snapshot</p>
                </div>
                <span className="ecogo-avatar">🌱</span>
              </div>

              <div className="ecogo-stats-grid">
                <div className="ecogo-stat">
                  <span>Scanned</span>
                  <strong>{30 + scanHistory.length - 3}</strong>
                  <small>items</small>
                </div>
                <div className="ecogo-stat">
                  <span>CO₂ saved</span>
                  <strong>8.51</strong>
                  <small>kg CO₂</small>
                </div>
                <div className="ecogo-stat">
                  <span>Eco Score</span>
                  <strong>94/100</strong>
                  <small>demo snapshot</small>
                </div>
                <div className="ecogo-stat">
                  <span>Best streak</span>
                  <strong>3 days</strong>
                  <small>keep going</small>
                </div>
              </div>

              <div className="ecogo-panel">
                <div className="ecogo-panel-heading">
                  <h4>Weekly Carbon Chart</h4>
                  <span>Last 7 days</span>
                </div>
                <div className="ecogo-chart">
                  <div className="ecogo-chart-labels">
                    <span>0.75 kg</span>
                    <span>0.50 kg</span>
                    <span>0.25 kg</span>
                    <span>0.00 kg</span>
                  </div>
                  <svg viewBox="0 0 300 130" role="img" aria-label="Illustrative weekly carbon chart">
                    <path d="M8 110 L8 22 L55 105 L100 110 L145 110 L190 110 L235 110 L285 110 L285 115 L8 115 Z" className="ecogo-chart-area"/>
                    <path d="M8 110 L55 22 L100 110 L145 110 L190 110 L235 110 L285 110" className="ecogo-chart-line"/>
                    {[8, 55, 100, 145, 190, 235, 285].map((x, i) => (
                      <circle key={x} cx={x} cy={i === 1 ? 22 : i === 0 ? 110 : 110} r="3.5" className="ecogo-chart-dot"/>
                    ))}
                  </svg>
                </div>
                <div className="ecogo-chart-days">
                  <span>Mon</span><span>Tue</span><span>Wed</span>
                  <span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                </div>
              </div>

              <div className="ecogo-panel">
                <h4>Scan History</h4>
                {scanHistory.slice(0, 3).map((name, index) => (
                  <div className="ecogo-history-item" key={`${name}-${index}`}>
                    <span className="ecogo-history-icon">♧</span>
                    <span>{name}</span>
                    <span className="ecogo-history-check">✓</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeScreen === "scan" && (
            <div className="ecogo-page ecogo-scan-page">
              <span className="ecogo-kicker">PRODUCT LOOKUP</span>
              <h3>Search Product</h3>
              <p className="ecogo-muted">
                Enter a product code to explore the demo lookup.
              </p>

              <label className="ecogo-input-label" htmlFor="ecogo-code">
                Product code
              </label>
              <input
                id="ecogo-code"
                className="ecogo-search-input"
                value={productCode}
                onChange={(event) => setProductCode(event.target.value)}
                placeholder="Enter product code"
              />
              <button className="ecogo-primary-button" onClick={handleSearch}>
                Search product
              </button>

              {searchResult ? (
                <div className="ecogo-product-result">
                  <div className="ecogo-product-image">🧀</div>
                  <span className="ecogo-kicker">DEMO PRODUCT</span>
                  <h4>{searchResult.name}</h4>
                  <p>Product code: {searchResult.code}</p>
                  <p className="ecogo-product-co2">
                    Example value: {searchResult.co2}
                  </p>
                  <button className="ecogo-primary-button" onClick={handleAddProduct}>
                    Add to scanned items
                  </button>
                </div>
              ) : (
                <div className="ecogo-empty-result">
                  <span>⌕</span>
                  <p>No matching demo product.</p>
                  <small>Try the sample code 20002819.</small>
                </div>
              )}

              {message && <p className="ecogo-feedback" role="status">{message}</p>}
              <button
                className="ecogo-secondary-button"
                onClick={() => {
                  setProductCode("");
                  setSearchResult(null);
                  setMessage("");
                }}
              >
                New search
              </button>
            </div>
          )}

          {activeScreen === "milestones" && (
            <div className="ecogo-page">
              <div className="ecogo-profile">
                <div className="ecogo-profile-avatar">🌿</div>
                <span className="ecogo-kicker">YOUR JOURNEY</span>
                <h3>Maisha Muhsana</h3>
                <p className="ecogo-muted">Your EcoGo progress</p>
                <strong className="ecogo-profile-saving">🌱 8.51 kg CO₂ saved</strong>
              </div>

              <div className="ecogo-panel">
                <div className="ecogo-panel-heading">
                  <h4>Weekly Trend</h4>
                  <span>kg CO₂</span>
                </div>
                <div className="ecogo-milestone-chart">
                  <div className="ecogo-milestone-bar tall" />
                  <div className="ecogo-milestone-bar" />
                  <div className="ecogo-milestone-bar" />
                  <div className="ecogo-milestone-bar" />
                  <div className="ecogo-milestone-bar" />
                  <div className="ecogo-milestone-bar" />
                  <div className="ecogo-milestone-bar" />
                </div>
                <div className="ecogo-chart-days">
                  <span>Mon</span><span>Tue</span><span>Wed</span>
                  <span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                </div>
              </div>

              <div className="ecogo-panel ecogo-goal-panel">
                <span className="ecogo-kicker">YOUR WEEKLY GOAL</span>
                <h4>8.51 / 10 kg CO₂</h4>
                <div className="ecogo-goal-track">
                  <div className="ecogo-goal-progress" />
                </div>
                <p>You're making progress towards your weekly goal.</p>
              </div>

              <div className="ecogo-badges">
                <span>♻️ Recycler</span>
                <span>🏆 Eco Hero</span>
              </div>
            </div>
          )}

          {activeScreen === "impact" && (
            <div className="ecogo-page">
              <span className="ecogo-kicker">YOUR CONTRIBUTION</span>
              <h3>Your Environmental Impact</h3>
              <p className="ecogo-muted">A snapshot of your progress</p>

              <div className="ecogo-impact-total">
                <span>🌱 Total Saved</span>
                <strong>8.51 kg CO₂</strong>
                <small>30 products scanned · demo snapshot</small>
              </div>

              <div className="ecogo-panel">
                <h4>🌍 Real-Life Equivalents</h4>
                <div className="ecogo-equivalent">
                  <span>🚗</span>
                  <div><strong>43 km</strong><small>not driven</small></div>
                </div>
                <div className="ecogo-equivalent">
                  <span>🍔</span>
                  <div><strong>6.8</strong><small>illustrative burger equivalent</small></div>
                </div>
                <div className="ecogo-equivalent">
                  <span>🌳</span>
                  <div><strong>0.41</strong><small>tree-year equivalent</small></div>
                </div>
                <p className="ecogo-disclaimer">
                  Equivalencies are reproduced as illustrative figures from
                  the supplied app screenshot, not independently validated.
                </p>
              </div>

              <div className="ecogo-tip-card">
                <span>💡 WEEKLY TIP</span>
                <p>
                  Choosing unpackaged produce and reusable options can help
                  reduce packaging waste.
                </p>
              </div>
            </div>
          )}
        </main>

        <nav className="ecogo-bottom-nav" aria-label="EcoGo demo screens">
          {screens.map((screen) => (
            <button
              type="button"
              key={screen.id}
              className={activeScreen === screen.id ? "selected" : ""}
              onClick={() => {
                setActiveScreen(screen.id);
                setMessage("");
              }}
              aria-current={activeScreen === screen.id ? "page" : undefined}
            >
              <span className="ecogo-nav-icon">{screen.icon}</span>
              <span>{screen.label}</span>
            </button>
          ))}
        </nav>
      </div>

      <p className="ecogo-demo-disclaimer">
        Interactive portfolio prototype inspired by the original EcoGo app.
        Some values and product records are demonstration data.
      </p>
    </section>
  );
}

export default EcoGoDemo;
