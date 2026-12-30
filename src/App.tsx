import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import City3D from './components/City3D';
import { achievements, journey, projects, skills, type Screen } from './data';

const MENU: { id: Screen; label: string; hint: string }[] = [
  { id: 'about', label: 'ABOUT ME', hint: 'The man behind the wheel' },
  { id: 'skills', label: 'SKILLS', hint: 'Weapons unlocked' },
  { id: 'projects', label: 'PROJECTS', hint: 'Missions completed' },
  { id: 'journey', label: 'JOURNEY', hint: 'Story mode so far' },
  { id: 'achievements', label: 'ACHIEVEMENTS', hint: 'Trophies on the shelf' },
  { id: 'contact', label: 'CONTACT', hint: 'Start a new mission together' },
];

const SCENE: Record<Screen, { img: string; sky: string; label: string }> = {
  menu: { img: '/assets/img/hero-sunset.webp', sky: 'linear-gradient(180deg,#2b0a4a 0%,#7b1e6e 45%,#ff5e3a 100%)', label: 'VICE CITY · SUNSET' },
  about: { img: '/assets/img/hero-sunset.webp', sky: 'linear-gradient(180deg,#1d2b64 0%,#7b2ff7 60%,#ff2e88 100%)', label: 'BOARDWALK · MORNING' },
  skills: { img: '/assets/img/neon-coding.webp', sky: 'linear-gradient(180deg,#05001a 0%,#1a0533 60%,#3d0a5e 100%)', label: 'NEON STREET · NIGHT' },
  projects: { img: '/assets/img/neon-coding.webp', sky: 'linear-gradient(180deg,#0a0a2e 0%,#3a0ca3 60%,#f72585 100%)', label: 'DOWNTOWN · BLUE HOUR' },
  journey: { img: '/assets/img/rooftop.webp', sky: 'linear-gradient(180deg,#141e46 0%,#5e2b97 60%,#ff7a18 100%)', label: 'ROOFTOP · DUSK' },
  achievements: { img: '/assets/img/rooftop.webp', sky: 'linear-gradient(180deg,#000428 0%,#2b0a4a 60%,#b537f2 100%)', label: 'SKYLINE · DEEP NIGHT' },
  contact: { img: '/assets/img/hero-sunset.webp', sky: 'linear-gradient(180deg,#3a1c71 0%,#d76d77 55%,#ffaf7b 100%)', label: 'SUNRISE · NEW MISSION' },
};

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);
  return now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: false });
}

function Minimap({ screen }: { screen: Screen }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d'); if (!ctx) return;
    let raf = 0; const start = performance.now();
    const spots: Record<Screen, [number, number]> = {
      menu: [50, 55], about: [30, 40], skills: [68, 30], projects: [78, 62],
      journey: [42, 72], achievements: [60, 82], contact: [24, 66],
    };
    const draw = (t: number) => {
      const s = (t - start) / 1000;
      ctx.clearRect(0, 0, 120, 120);
      ctx.fillStyle = 'rgba(10,10,40,.85)'; ctx.fillRect(0, 0, 120, 120);
      ctx.strokeStyle = 'rgba(0,229,255,.35)'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.moveTo(0, 84); ctx.bezierCurveTo(40, 70, 70, 96, 120, 78); ctx.stroke();
      ctx.strokeStyle = 'rgba(255,46,136,.4)'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(38, 120); ctx.moveTo(0, 34); ctx.lineTo(120, 26); ctx.moveTo(86, 0); ctx.lineTo(72, 120); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,.5)';
      [[18, 18], [98, 44], [52, 14], [104, 100], [14, 104]].forEach(([x, y]) => ctx.fillRect(x, y, 4, 4));
      const [x, y] = spots[screen];
      const pulse = 6 + Math.sin(s * 4) * 2.5;
      ctx.strokeStyle = '#ffd60a'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x, y, pulse + 4, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#ffd60a';
      ctx.beginPath(); ctx.moveTo(x, y - 7); ctx.lineTo(x + 5, y + 5); ctx.lineTo(x - 5, y + 5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.font = 'bold 11px Archivo, sans-serif'; ctx.fillText('N', 8, 16);
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [screen]);
  return <canvas ref={ref} width={120} height={120} className="minimap" aria-hidden="true" />;
}

export default function App() {
  const [started, setStarted] = useState(false);
  const [load, setLoad] = useState(0);
  const [screen, setScreen] = useState<Screen>('menu');
  const [visited, setVisited] = useState<Set<Screen>>(new Set(['menu']));
  const [toast, setToast] = useState<string | null>(null);
  const [money, setMoney] = useState(0);
  const clock = useClock();
  const mainRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const t = setInterval(() => setLoad((v) => Math.min(100, v + Math.random() * 16)), 160);
    return () => clearInterval(t);
  }, []);

  const stars = Math.min(5, visited.size - 1 + (started ? 1 : 0));
  const scene = SCENE[screen];

  const go = (s: Screen) => {
    setScreen(s);
    setVisited((prev) => {
      const next = new Set(prev);
      if (!next.has(s)) {
        next.add(s);
        setMoney((m) => m + 1000);
        setToast(s === 'contact' ? 'MISSION PASSED — RESPECT +' : `MISSION PASSED — ${s.toUpperCase()} UNLOCKED`);
        setTimeout(() => setToast(null), 3200);
      }
      return next;
    });
    mainRef.current?.scrollTo({ top: 0 });
  };

  useEffect(() => {
    if (!started) return;
    gsap.fromTo('.screen-in', { opacity: 0, y: 34, scale: 0.985 }, { opacity: 1, y: 0, scale: 1, duration: 0.7, ease: 'power3.out', stagger: 0.07 });
  }, [screen, started]);

  const moneyText = useMemo(() => '$' + String(money).padStart(8, '0'), [money]);

  if (!started) {
    return (
      <div className="intro" style={{ background: SCENE.menu.sky }}>
        <img className="intro-img" src={SCENE.menu.img} alt="" />
        <div className="intro-shade" />
        <City3D />
        <div className="intro-center">
          <p className="intro-kicker">CYBERSECURITY RESEARCHER · WEB DEVELOPER</p>
          <h1 className="logo"><span>SURYA</span><span className="logo-script">prakash</span></h1>
          <p className="intro-sub">VICE CITY PORTFOLIO — TAMIL NADU EDITION</p>
          <div className="loadbar"><div style={{ width: `${load}%` }} /></div>
          <p className="loadtext">{load < 100 ? `LOADING VICE CITY… ${Math.floor(load)}%` : 'LOADING COMPLETE'}</p>
          <button className="press-start" disabled={load < 100} onClick={() => { setStarted(true); setMoney(1000); setToast('WELCOME TO VICE CITY'); setTimeout(() => setToast(null), 3200); }}>
            ▶ PRESS START
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="game" style={{ background: scene.sky }}>
      <img key={scene.img} className="scene-img" src={scene.img} alt="" />
      <div className="scene-shade" />
      <City3D />

      <header className="hud">
        <button className="hud-logo" onClick={() => go('menu')}>SURYA<span>prakash</span></button>
        <div className="hud-right">
          <div className="hud-stars" aria-label={`${stars} of 5 wanted stars`}>
            {[0, 1, 2, 3, 4].map((i) => <span key={i} className={i < stars ? 'star on' : 'star'}>★</span>)}
          </div>
          <div className="hud-clock">{clock}</div>
          <div className="hud-money">{moneyText}</div>
        </div>
      </header>

      <div className="scene-label">{scene.label}</div>
      <Minimap screen={screen} />
      {toast && <div className="toast" role="status">{toast}<small>+ $1,000</small></div>}

      <main ref={mainRef} className="stage">
        {screen === 'menu' && (
          <section className="menu-screen">
            <p className="screen-in kicker">MAIN MENU</p>
            <h2 className="screen-in big-title">Choose your<br /><em>mission.</em></h2>
            <nav className="menu-list" aria-label="Portfolio menu">
              {MENU.map((m, i) => (
                <button key={m.id} className="screen-in menu-item" onClick={() => go(m.id)}>
                  <span className="menu-num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="menu-label">{m.label}</span>
                  <span className="menu-hint">{visited.has(m.id) ? '✓ ' : ''}{m.hint}</span>
                  <span className="menu-arrow">▶</span>
                </button>
              ))}
            </nav>
          </section>
        )}

        {screen === 'about' && (
          <section className="panel-screen">
            <p className="screen-in kicker">ABOUT ME</p>
            <h2 className="screen-in big-title">The man behind<br /><em>the wheel.</em></h2>
            <div className="screen-in card wide">
              <p>Hey, I'm <strong>Suryaprakash Pichaiya</strong> — cybersecurity researcher and web developer from Aranthangi, Tamil Nadu. I build modern web apps with TypeScript and React, run my own private cloud, and keep Kali Linux close.</p>
              <div className="stat-grid">
                <div><b>97+</b><span>Public repos</span></div>
                <div><b>17</b><span>GitHub stars</span></div>
                <div><b>34+</b><span>Own projects</span></div>
                <div><b>TN</b><span>Home turf</span></div>
              </div>
            </div>
          </section>
        )}

        {screen === 'skills' && (
          <section className="panel-screen">
            <p className="screen-in kicker">SKILLS UNLOCKED</p>
            <h2 className="screen-in big-title">Weapons of<br /><em>choice.</em></h2>
            <div className="screen-in card wide">
              {skills.map((s) => (
                <div className="skill" key={s.name}>
                  <div className="skill-head"><span>{s.name}</span><b>{s.level}%</b></div>
                  <div className="skill-bar"><div style={{ width: `${s.level}%` }} /></div>
                </div>
              ))}
            </div>
          </section>
        )}

        {screen === 'projects' && (
          <section className="panel-screen">
            <p className="screen-in kicker">PROJECTS SHOWCASE</p>
            <h2 className="screen-in big-title">Missions<br /><em>completed.</em></h2>
            <div className="project-grid">
              {projects.map((p) => (
                <article className="screen-in card project" key={p.name}>
                  <div className="project-top"><span className="tag">{p.tag}</span><span className="reward">{p.reward}</span></div>
                  <h3>{p.name}{p.stars ? <span className="pstar"> ★{p.stars}</span> : null}</h3>
                  <p>{p.desc}</p>
                  <div className="chips">{p.tech.map((t) => <span key={t}>{t}</span>)}</div>
                </article>
              ))}
            </div>
            <a className="screen-in cta" href="https://github.com/suryaprakash251201" target="_blank" rel="noreferrer">VIEW ALL ON GITHUB ▶</a>
          </section>
        )}

        {screen === 'journey' && (
          <section className="panel-screen">
            <p className="screen-in kicker">JOURNEY</p>
            <h2 className="screen-in big-title">Story mode<br /><em>so far.</em></h2>
            <div className="timeline">
              {journey.map((j) => (
                <div className="screen-in card t-item" key={j.title}>
                  <span className="t-year">{j.year}</span>
                  <div><h3>{j.title}</h3><p>{j.desc}</p></div>
                </div>
              ))}
            </div>
          </section>
        )}

        {screen === 'achievements' && (
          <section className="panel-screen">
            <p className="screen-in kicker">ACHIEVEMENTS UNLOCKED</p>
            <h2 className="screen-in big-title">Trophy<br /><em>shelf.</em></h2>
            <div className="project-grid">
              {achievements.map((a) => (
                <article className="screen-in card project" key={a.title}>
                  <div className="trophy">🏆</div>
                  <h3>{a.title}</h3>
                  <p>{a.desc}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {screen === 'contact' && (
          <section className="panel-screen">
            <p className="screen-in kicker">CONTACT</p>
            <h2 className="screen-in big-title">Start a new<br /><em>mission.</em></h2>
            <div className="screen-in card wide contact-card">
              <p>Have a project, a security question, or just want to talk tech? The garage door is open.</p>
              <a className="cta" href="mailto:suryaprakash251201@gmail.com">SEND MESSAGE ▶</a>
              <div className="contact-links">
                <a href="https://github.com/suryaprakash251201" target="_blank" rel="noreferrer">GitHub</a>
                <a href="https://www.instagram.com/cytroksys" target="_blank" rel="noreferrer">Instagram</a>
                <span>Aranthangi, Tamil Nadu</span>
              </div>
            </div>
            <p className="screen-in mission-complete">MISSION COMPLETE — THANKS FOR PLAYING ★</p>
          </section>
        )}
      </main>

      <nav className="dock" aria-label="Screens">
        <button className={screen === 'menu' ? 'on' : ''} onClick={() => go('menu')}>MENU</button>
        {MENU.map((m) => (
          <button key={m.id} className={screen === m.id ? 'on' : ''} onClick={() => go(m.id)}>{m.label}</button>
        ))}
      </nav>
    </div>
  );
}
