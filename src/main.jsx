import { useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './styles.css';

gsap.registerPlugin(ScrollTrigger);

const Arrow = ({ diagonal = false }) => (
  <svg aria-hidden="true" viewBox="0 0 20 20" className="arrow">
    {diagonal ? <path d="M5 15 15 5M6 5h9v9" /> : <path d="M3 10h13m-5-5 5 5-5 5" />}
  </svg>
);

function App() {
  const page = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set('.nav, .hero-title .line, .hero-subtitle, .hero-actions, .portrait-wrap, .float-card, .side-note, .focus-stamp, .reveal', { opacity: 1, y: 0, yPercent: 0 });
        return;
      }
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro.from('.nav', { y: -18, opacity: 0, duration: 0.75 })
        .from('.hero-title .line', { yPercent: 110, opacity: 0, duration: 1, stagger: 0.12 }, '-=0.35')
        .from('.hero-subtitle, .hero-actions', { y: 16, opacity: 0, duration: 0.7, stagger: 0.12 }, '-=0.55')
        .from('.portrait-wrap', { y: 80, opacity: 0, duration: 1.1 }, '-=0.5')
        .from('.float-card, .side-note, .focus-stamp', { y: 16, opacity: 0, duration: 0.7, stagger: 0.1 }, '-=0.6');

      gsap.to('.focus-stamp', { rotate: 360, duration: 32, ease: 'none', repeat: -1 });
      gsap.to('.thought-card', { y: -9, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      gsap.to('.ideas-card', { y: 8, duration: 3.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      gsap.utils.toArray('.reveal').forEach((el) => {
        gsap.from(el, { y: 28, opacity: 0, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 86%' } });
      });
      gsap.to('.portrait-wrap img', { yPercent: -7, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 } });
    }, page);
    return () => ctx.revert();
  }, []);

  return (
    <main ref={page} id="top">
      <div className="ambient-glow" />
      <div className="site-frame">
        <header className="nav">
          <a className="wordmark" href="#top">Biraj<span>®</span></a>
          <nav className="nav-pill" aria-label="Main navigation">
            <a href="#about">About</a><a href="#work">What I do</a><a href="#connect">Connect</a>
          </nav>
          <a className="nav-cta" href="https://www.linkedin.com/in/biraj-sharma-641ab33b8/" target="_blank" rel="noreferrer">Say hello <Arrow diagonal /></a>
        </header>

        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-center">
            <h1 className="hero-title" id="hero-title"><span className="line"><span>Curious mind,</span></span><span className="line"><em>open possibilities.</em></span></h1>
            <p className="hero-subtitle">A personal space for the work, ideas, and moments that make up my story.</p>
            <div className="hero-actions"><a className="button button-black" href="#about">Get to know me <Arrow /></a><a className="button button-light" href="#work"><span className="play-icon">↓</span> Explore my world</a></div>
          </div>

          <div className="focus-stamp" aria-hidden="true"><span>CURIOUS BY NATURE · ALWAYS LEARNING ·</span><b>✳</b></div>
          <article className="float-card thought-card"><span className="card-icon sound-icon">⌁</span><strong>Thoughts<br />into progress.</strong><p>Stay curious.<br />Keep making.</p></article>
          <article className="float-card ideas-card"><span className="avatar-stack"><i>B</i><i>R</i><i>+</i></span><strong>Ideas, anytime,<br />anywhere.</strong><p>Always open to<br />a good conversation.</p></article>
          <div className="connector connector-left" /><div className="connector connector-right" />

          <div className="portrait-wrap"><img src="./images/biraj-portrait-original.png" alt="Portrait of Biraj" /></div>
          <div className="side-note side-note-left"><span className="mini-rule" /><p>HERE FOR<br /><strong>WHAT’S NEXT</strong></p><span className="note-star">✳</span></div>
          <div className="side-note side-note-right"><span className="mini-rule" /><p>LESS NOISE.<br /><strong>MORE MEANING.</strong></p><span className="note-star">✳</span></div>
          <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><b>↓</b></a>
        </section>

        <section className="below-fold" id="about">
          <div className="section-heading reveal"><span>01 / ABOUT</span><span className="section-symbol">✳</span></div>
          <div className="about-layout reveal"><h2>Learning,<br /><em>making, becoming.</em></h2><div><p className="about-lead">Hi, I’m Biraj. This is a space to share the work and ideas I want to bring into the world.</p><p>I’ll keep adding the things I’m exploring and the work I’m proud to share. The story is still unfolding—and that’s the fun part.</p><a className="inline-link" href="https://www.instagram.com/_birajrijal/" target="_blank" rel="noreferrer">A glimpse into my world <Arrow diagonal /></a></div></div>
        </section>

        <section className="work-section" id="work">
          <div className="section-heading reveal"><span>02 / IN PROGRESS</span><span className="section-aside">A few things taking shape.</span></div>
          <div className="work-grid">
            <article className="work-card reveal"><div className="work-art art-focus"><span className="focus-orbit orbit-a"/><span className="focus-orbit orbit-b"/><div className="focus-word">GOOD<br /><em>things</em><br />TAKE SHAPE<span>.</span></div><span className="sparkle">✳</span><span className="art-index">01</span></div><div className="work-copy"><div><span>THE NEXT CHAPTER</span><h3>Room for what’s next.</h3></div><Arrow diagonal /></div><p>New ideas, new challenges, and good work ahead. More soon.</p></article>
            <article className="work-card reveal"><div className="work-art art-learning"><div className="orbit-face">☺</div><span className="learn-label">ALWAYS<br />LEARNING</span><span className="art-index">02</span></div><div className="work-copy"><div><span>THE DAILY PRACTICE</span><h3>Curiosity in motion.</h3></div><Arrow diagonal /></div><p>Following interesting questions, learning by doing, and staying open.</p></article>
          </div>
        </section>

        <footer className="footer" id="connect"><div className="section-heading reveal"><span>03 / SAY HELLO</span><span className="section-symbol">↘</span></div><div className="footer-main reveal"><h2>Let’s see<br /><em>what’s next.</em></h2><a className="contact-orb" href="https://www.linkedin.com/in/biraj-sharma-641ab33b8/" target="_blank" rel="noreferrer"><span>LET’S<br />CONNECT</span><Arrow diagonal /></a></div><div className="footer-bottom"><a className="wordmark" href="#top">Biraj<span>®</span></a><span>MADE WITH CURIOSITY · 2026</span><div><a href="https://www.linkedin.com/in/biraj-sharma-641ab33b8/" target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a><a href="https://www.instagram.com/_birajrijal/" target="_blank" rel="noreferrer">Instagram <Arrow diagonal /></a></div></div></footer>
      </div>
    </main>
  );
}

export default App;

createRoot(document.getElementById('root')).render(<App />);
