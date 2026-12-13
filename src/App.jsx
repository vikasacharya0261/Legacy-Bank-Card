import React, { useState } from "react";

function BrandMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 28 28" aria-hidden="true">
      <path d="M4 8.2 14 2l10 5.8-6.1 3.6L8 5.6z" fill="#50efa4" />
      <path d="M4 11.1 10.1 7.5v7.2L4 18.3z" fill="#12bf78" />
      <path d="m12 16.3 6-3.5v7.1L8 26l-4-2.4v-3.1l8-4.7z" fill="#39e792" />
      <path d="m18 12.8 6-3.5v11.2l-6 3.5z" fill="#10b96d" />
    </svg>
  );
}

function CrystalArtwork() {
  return (
    <svg className="crystal-art" viewBox="0 0 440 500" role="img" aria-label="Emerald glass bank card floating above a glowing crystal pedestal">
      <defs>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#92ffe0" stopOpacity=".9" />
          <stop offset=".22" stopColor="#10b990" stopOpacity=".55" />
          <stop offset=".52" stopColor="#003c38" stopOpacity=".92" />
          <stop offset=".8" stopColor="#0de0b0" stopOpacity=".55" />
          <stop offset="1" stopColor="#001c24" stopOpacity=".95" />
        </linearGradient>
        <linearGradient id="glassSide" x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#00785f" />
          <stop offset=".44" stopColor="#37ffd0" />
          <stop offset="1" stopColor="#004d53" />
        </linearGradient>
        <linearGradient id="card" x1=".1" y1="0" x2=".95" y2="1">
          <stop stopColor="#24d9b0" />
          <stop offset=".4" stopColor="#006455" />
          <stop offset="1" stopColor="#001b26" />
        </linearGradient>
        <linearGradient id="coin" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#b5ffe4" />
          <stop offset=".35" stopColor="#00aa7f" />
          <stop offset="1" stopColor="#003e3b" />
        </linearGradient>
        <filter id="glow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
        <filter id="soft-shadow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>

      <ellipse cx="221" cy="456" rx="136" ry="25" fill="#08eac0" opacity=".22" filter="url(#glow)" />
      <ellipse cx="219" cy="457" rx="122" ry="16" fill="#061512" opacity=".76" filter="url(#soft-shadow)" />

      {/* Floating emerald coins */}
      <g transform="rotate(22 91 233)">
        <ellipse cx="91" cy="233" rx="31" ry="14" fill="#001b1a" opacity=".8" />
        <ellipse cx="89" cy="227" rx="30" ry="13" fill="url(#coin)" stroke="#59ffcf" strokeWidth="2" />
        <ellipse cx="89" cy="227" rx="21" ry="7.5" fill="none" stroke="#a5ffe6" strokeOpacity=".64" />
        <path d="m75 225 13-7 14 9-13 8z" fill="#b5ffe4" opacity=".4" />
      </g>
      <g transform="rotate(-27 350 231)">
        <ellipse cx="350" cy="233" rx="29" ry="12" fill="#001b1a" opacity=".8" />
        <ellipse cx="350" cy="227" rx="29" ry="12" fill="url(#coin)" stroke="#51f8c7" strokeWidth="2" />
        <ellipse cx="350" cy="227" rx="20" ry="6.5" fill="none" stroke="#a5ffe6" strokeOpacity=".65" />
      </g>
      <g transform="rotate(13 127 286)">
        <ellipse cx="127" cy="290" rx="28" ry="34" fill="#001d1a" />
        <ellipse cx="127" cy="282" rx="27" ry="33" fill="url(#coin)" stroke="#3dffc6" strokeWidth="2" />
        <path d="m112 274 18-16 13 27-21 20-12-17z" fill="#a5ffe6" opacity=".24" />
        <path d="m120 262 12 38" stroke="#baffea" strokeOpacity=".52" />
      </g>
      <g transform="rotate(-13 314 286)">
        <ellipse cx="314" cy="290" rx="28" ry="34" fill="#001d1a" />
        <ellipse cx="314" cy="282" rx="27" ry="33" fill="url(#coin)" stroke="#3dffc6" strokeWidth="2" />
        <path d="m298 270 18-15 13 31-20 20-13-20z" fill="#a5ffe6" opacity=".24" />
      </g>

      {/* Tilted translucent bank card */}
      <g transform="translate(220 155) rotate(34)">
        <path d="M-74-116 72-116 86-100 86 83 70 100-77 100-90 83-90-99z" fill="#00ffc0" opacity=".24" filter="url(#glow)" />
        <path d="M-75-117 69-117 84-101 84 80 69 96-75 96-89 80-89-101z" fill="url(#card)" stroke="#6bffe0" strokeWidth="2" />
        <path d="m-75-117 144 0 15 16-176 0z" fill="#7dffe3" opacity=".24" />
        <path d="m-89-101 14 0 0 197-14-16z" fill="#39f7cb" opacity=".28" />
        <path d="m69-117 15 16 0 181-15 16z" fill="#00151c" opacity=".73" />
        <path d="M-60-72 57-72M-57-61 34-61M-58 58 51 58" stroke="#90ffe2" strokeOpacity=".27" strokeWidth="2" />
        <path d="m-60-36 35-27 21 29-34 34zM23 2l44-33M-54 34l24-20" stroke="#72ffdc" strokeOpacity=".32" strokeWidth="3" />
        <rect x="-45" y="12" width="31" height="25" rx="4" fill="#d4cda0" stroke="#fff5c8" strokeWidth="2" />
        <path d="M-35 12v25m11-25v25m-21-13h31" stroke="#726b4b" strokeWidth="1.5" />
        <circle cx="42" cy="27" r="6" fill="none" stroke="#b0ffe7" strokeWidth="2" />
        <circle cx="60" cy="27" r="6" fill="none" stroke="#b0ffe7" strokeWidth="2" />
        <path d="m-51-93 73-3M-49-85-7-87" stroke="#c4fff2" strokeOpacity=".7" strokeWidth="2" />
        <path d="m-66-38 15-37 16 10-17 42zM35-108l20 9-15 38-23-8z" fill="#c7fff2" opacity=".1" />
      </g>

      {/* Upper glowing cap */}
      <path d="m170 327 50-28 50 28-50 30z" fill="#073b38" stroke="#8affdf" strokeWidth="2" />
      <path d="m170 327 50 30v28l-50-30z" fill="#006956" stroke="#42f5c4" strokeWidth="2" />
      <path d="m270 327-50 30v28l50-30z" fill="#002b34" stroke="#35e9bd" strokeWidth="2" />
      <path d="m178 327 42-23 42 23-42 25z" fill="url(#glass)" stroke="#b4ffe8" strokeWidth="2" />
      <path d="m186 328 34-19 34 19-34 20z" fill="#071c20" opacity=".62" />

      {/* Main faceted pedestal */}
      <path d="m137 359 83-47 83 47v71l-83 49-83-49z" fill="url(#glass)" stroke="#58ffd0" strokeWidth="2.5" />
      <path d="m137 359 83 49v71l-83-49z" fill="#00634f" fillOpacity=".87" stroke="#79ffe0" strokeWidth="2" />
      <path d="m303 359-83 49v71l83-49z" fill="#002c36" fillOpacity=".92" stroke="#36f2cb" strokeWidth="2" />
      <path d="m137 359 83-47 83 47-83 49z" fill="#0c564e" stroke="#b2ffe8" strokeWidth="2" />
      <path d="m155 359 65-37 65 37-65 38z" fill="url(#glass)" stroke="#7bffdc" strokeWidth="2" />
      <path d="m167 359 53-30 53 30-53 31z" fill="#061f22" opacity=".72" />
      <path d="m154 402 66 39v19l-66-40z" fill="#46ffd0" opacity=".24" />
      <path d="m286 400-66 41v20l66-39z" fill="#45ffe1" opacity=".17" />
      <path d="m145 429 75 44 75-44" fill="none" stroke="#b2ffe9" strokeWidth="2" opacity=".8" />
      <path d="m137 359 10 5v59l-10-6zM293 363l10-4v59l-10 6z" fill="#b6fff0" opacity=".45" />
      <path d="m220 410 0 65" stroke="#b1ffed" strokeOpacity=".32" strokeWidth="2" />
    </svg>
  );
}

const navItems = ["Home", "About", "Services", "Pricing", "Solution"];

function App() {
  const [activeNav, setActiveNav] = useState("Home");
  const [menu, setMenu] = useState("");
  const [modal, setModal] = useState("");

  const chooseNav = (item) => {
    setActiveNav(item);
    if (item === "Services") {
      setMenu(menu === "services" ? "" : "services");
      return;
    }
    setMenu("");
    if (item !== "Home") setModal(item);
  };

  return (
    <main className="page">
      <section className="showcase" aria-label="UpFound startup funding">
        <div className="hero">
          <header className="topbar">
            <a className="brand" href="#home" onClick={() => { setActiveNav("Home"); setMenu(""); }} aria-label="UpFound home">
              <BrandMark />
              <span>UpFound</span>
            </a>

            <nav className="navigation" aria-label="Main navigation">
              <div className="nav-links">
                {navItems.map((item) => (
                  <button
                    className={`nav-link ${activeNav === item ? "selected" : ""}`}
                    key={item}
                    onClick={() => chooseNav(item)}
                    aria-expanded={item === "Services" ? menu === "services" : undefined}
                  >
                    {item}{item === "Services" && <span className="chevron">⌄</span>}
                  </button>
                ))}
                <button className="language" onClick={() => setMenu(menu === "language" ? "" : "language")} aria-expanded={menu === "language"}>
                  <span className="globe">◎</span> English <span className="chevron">⌄</span>
                </button>
              </div>
              {menu === "services" && (
                <div className="dropdown services-menu">
                  <button onClick={() => { setMenu(""); setModal("Funding support"); }}>Funding support</button>
                  <button onClick={() => { setMenu(""); setModal("Growth strategy"); }}>Growth strategy</button>
                  <button onClick={() => { setMenu(""); setModal("Startup mentoring"); }}>Startup mentoring</button>
                </div>
              )}
              {menu === "language" && (
                <div className="dropdown language-menu">
                  <button onClick={() => setMenu("")}>English <span>✓</span></button>
                  <button onClick={() => setMenu("")}>Español</button>
                  <button onClick={() => setMenu("")}>Français</button>
                </div>
              )}
            </nav>

            <button className="login-button" onClick={() => setModal("Login / Register")}>Login / Register</button>
          </header>

          <h1 className="headline">Legacy Bank</h1>
          <div className="art-glow" aria-hidden="true" />
          <CrystalArtwork />

          <aside className="socials" aria-label="Social media">
            <button aria-label="Instagram" onClick={() => setModal("Instagram")}>
              <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="3" y="3" width="14" height="14" rx="4" /><circle cx="10" cy="10" r="3.2" /><circle className="dot" cx="14.5" cy="5.6" r=".8" /></svg>
            </button>
            <button className="facebook" aria-label="Facebook" onClick={() => setModal("Facebook")}>
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M11.7 18v-7h2.4l.4-2.8h-2.8V6.4c0-.8.2-1.3 1.4-1.3h1.5V2.6c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v1.8H6v2.8h2.5v7z" />
              </svg>
            </button>
            <button aria-label="X" onClick={() => setModal("X")}>
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m5 3.5 10 13M15 3.5l-10 13" /></svg>
            </button>
          </aside>

          <section className="intro" id="home">
            <h2>FUEL FOR<br />STARTUPS</h2>
            <p>Strategic guidance, funding support,<br />and growth acceleration for early-<br className="desktop-break" />stage ventures.</p>
            <div className="cta-row">
              <button className="primary-button" onClick={() => setModal("Get Started")}>Get Started</button>
              <button className="secondary-button" onClick={() => setModal("Contact Us")}>Contact Us</button>
            </div>
          </section>

          <section className="stats-card" aria-label="Startup success rate">
            <div className="stats-heading">
              <h2>Launching Startups</h2>
              <button aria-label="View startup insights" onClick={() => setModal("Startup insights")}>↗</button>
            </div>
            <div className="stats-content">
              <div className="rates">
                <p><strong>83%</strong> Success Rate</p>
                <p><strong>17%</strong> Failure Rate</p>
              </div>
              <div className="gauge" role="meter" aria-label="Startup success rate" aria-valuemin="0" aria-valuemax="100" aria-valuenow="83">
                <svg viewBox="0 0 70 70" aria-hidden="true">
                  <path className="gauge-track" d="M10 54a29 29 0 1 1 50 0" />
                  <path className="gauge-value" pathLength="100" d="M10 54a29 29 0 1 1 50 0" />
                </svg>
                <span>83%</span>
                <small>↑ 4.52 %</small>
              </div>
            </div>
          </section>

          <button className="scroll-cue" onClick={() => setModal("Explore more")} aria-label="Scroll to explore more">
            <span className="mouse-icon"><i /></span>
            <span>Scroll to<br />explore more</span>
          </button>
        </div>
      </section>

      {modal && (
        <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setModal(""); }}>
          <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
            <button className="close-modal" onClick={() => setModal("")} aria-label="Close dialog">×</button>
            <BrandMark />
            <p className="modal-eyebrow">UPFOUND • STARTUP PARTNERS</p>
            <h2 id="modal-title">{modal}</h2>
            <p>Let’s turn your next big idea into lasting momentum. Tell us a little about your venture and our team will be in touch.</p>
            <form onSubmit={(event) => { event.preventDefault(); setModal("Thanks — we’ll be in touch!"); }}>
              <label>
                Your email
                <input type="email" placeholder="you@company.com" required />
              </label>
              <button className="primary-button" type="submit">Continue <span>→</span></button>
            </form>
          </section>
        </div>
      )}
    </main>
  );
}

export default App;
