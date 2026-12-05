import './style.css';
import profile from './generated.json';

const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const safeUrl = value => /^https:\/\//i.test(value || '') ? escape(value) : '';
const lines = values => values.map(item => `<li>${escape(item)}</li>`).join('');
const card = (item, index, type) => `<article class="work-card reveal"><div class="work-top"><span class="work-index">${String(index + 1).padStart(2, '0')} / ${escape(type)}</span><span class="work-icon" aria-hidden="true">↗</span></div><h3>${escape(item.title)}</h3>${item.details.length ? `<p>${escape(item.details.join(' ').slice(0, 330))}</p>` : ''}</article>`;
const social = (label, url) => url ? `<a href="${safeUrl(url)}" target="_blank" rel="noopener noreferrer">${label}<span aria-hidden="true">↗</span></a>` : '';
const hasCv = !!profile.cvUrl;

document.querySelector('#app').innerHTML = `
  <div class="ambient ambient-one"></div><div class="ambient ambient-two"></div>
  <header class="site-header" id="top">
    <a class="brand" href="#top" aria-label="Satyaki Ghosh, home"><span class="brand-mark">SG<span>.</span></span><span class="brand-name">SATYAKI GHOSH</span></a>
    <nav aria-label="Main navigation"><a href="#about">ABOUT</a><a href="#work">WORK</a><a href="#stack">STACK</a><a href="#contact">CONTACT</a></nav>
    <a class="nav-cta" href="${hasCv ? escape(profile.cvUrl) : '#contact'}" ${hasCv ? 'download' : ''}>${hasCv ? 'RESUME' : 'LET’S TALK'} <span aria-hidden="true">↗</span></a>
    <button class="menu-toggle" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
  </header>
  <main>
    <section class="hero section-shell" aria-labelledby="hero-title">
      <div class="hero-copy reveal">
        <div class="eyebrow"><span class="signal"></span> AI ENGINEER <span class="eyebrow-divider">/</span> BUILDING WHAT'S NEXT</div>
        <h1 id="hero-title">Intelligence,<br><em>engineered.</em></h1>
        <p class="hero-description">${escape(profile.summary || 'Hi, I’m Satyaki. I build at the intersection of artificial intelligence, software, and human curiosity — turning complex ideas into useful experiences.')}</p>
        <div class="hero-actions"><a class="button button-primary" href="#work">EXPLORE MY WORK <span aria-hidden="true">↗</span></a><a class="button button-ghost" href="#contact">GET IN TOUCH <span aria-hidden="true">↗</span></a></div>
      </div>
      <div class="hero-art reveal" aria-hidden="true"><div class="orb-glow"></div><div class="orb-grid"></div><div class="orb-core"><div class="orb-inner"></div></div><span class="orbit orbit-a"></span><span class="orbit orbit-b"></span><div class="art-caption"><span>01 / HUMAN CURIOSITY</span><span>∞ / MACHINE INTELLIGENCE</span></div></div>
      <div class="hero-foot"><span>SCROLL TO EXPLORE <span class="down">↓</span></span><span>PORTFOLIO / ${new Date().getFullYear()}</span></div>
    </section>
    <section class="marquee" aria-label="Areas of focus"><div class="marquee-track">AI ENGINEERING <span>✳</span> MACHINE LEARNING <span>✳</span> CREATIVE PROBLEM SOLVING <span>✳</span> AI ENGINEERING <span>✳</span> MACHINE LEARNING <span>✳</span> CREATIVE PROBLEM SOLVING <span>✳</span></div></section>
    <section class="about section-shell section-pad" id="about"><div class="section-heading reveal"><span class="section-kicker">/ 01 — INTRODUCTION</span><h2>Human thinking.<br><span>Machine scale.</span></h2></div><div class="about-grid"><p class="about-lead reveal">I’m <strong>${escape(profile.name)}</strong>, an AI engineer interested in making intelligent systems feel clear, useful, and remarkably human.</p><div class="about-aside reveal"><p>${escape(profile.summary || 'My work spans the space between research and real products. I care about the details: how a model is built, how a system behaves, and how it helps the person using it.')}</p><a class="text-link" href="${hasCv ? escape(profile.cvUrl) : '#contact'}" ${hasCv ? 'download' : ''}>${hasCv ? 'DOWNLOAD MY CV' : 'CONNECT WITH ME'} <span aria-hidden="true">↗</span></a></div></div></section>
    <section class="work section-shell section-pad" id="work"><div class="section-heading reveal"><span class="section-kicker">/ 02 — SELECTED WORK</span><div class="heading-row"><h2>Ideas into<br><span>impact.</span></h2><p>${profile.projects.length ? 'A selection of projects drawn directly from my latest CV.' : 'The questions I like working on, and the systems I enjoy building.'}</p></div></div><div class="work-grid">${profile.projects.length ? profile.projects.map((item, i) => card(item, i, 'PROJECT')).join('') : [
      {title:'Intelligent systems',details:['Designing AI workflows that solve real problems with clarity and purpose.']},
      {title:'From model to product',details:['Connecting experimentation, engineering, and thoughtful user experiences.']},
      {title:'Learning in the open',details:['Exploring new ideas in machine learning and turning them into practical tools.']}
    ].map((item, i) => card(item, i, 'FOCUS')).join('')}</div></section>
    <section class="stack section-pad" id="stack"><div class="section-shell stack-inner"><div class="section-heading reveal"><span class="section-kicker">/ 03 — THE TOOLKIT</span><h2>Built with<br><span>intention.</span></h2></div><div class="stack-content reveal"><p>${profile.skills.length ? 'Technologies and methods from my latest CV.' : 'Curiosity leads the way. The right tools follow the problem.'}</p><div class="skill-list">${(profile.skills.length ? profile.skills : ['Artificial Intelligence','Machine Learning','Software Engineering','Data-driven Thinking','Product Mindset','Continuous Learning']).map((skill,i)=>`<span class="skill-chip"><span>${String(i+1).padStart(2,'0')}</span>${escape(skill)}</span>`).join('')}</div></div></div></section>
    ${profile.experience.length ? `<section class="experience section-shell section-pad" id="experience"><div class="section-heading reveal"><span class="section-kicker">/ 04 — EXPERIENCE</span><h2>The path<br><span>so far.</span></h2></div><div class="timeline">${profile.experience.map((item,i)=>`<article class="timeline-item reveal"><span class="timeline-num">${String(i+1).padStart(2,'0')}</span><div><h3>${escape(item.title)}</h3>${item.details.length ? `<p>${escape(item.details.join(' ').slice(0,450))}</p>` : ''}</div></article>`).join('')}</div></section>` : ''}
    ${profile.education.length || profile.certifications.length ? `<section class="credentials section-shell section-pad"><div class="section-heading reveal"><span class="section-kicker">/ ${profile.experience.length ? '05' : '04'} — CREDENTIALS</span><h2>Always<br><span>learning.</span></h2></div><div class="credential-grid">${profile.education.map((item,i)=>card(item,i,'EDUCATION')).join('')}${profile.certifications.map((item,i)=>card({title:item,details:[]},i,'CERTIFICATION')).join('')}</div></section>` : ''}
    <section class="contact section-pad" id="contact"><div class="section-shell contact-inner reveal"><span class="section-kicker">/ NEXT — LET'S CONNECT</span><h2>Have an idea?<br><em>Let's build it.</em></h2><p>Open to conversations about AI, engineering, and interesting problems worth solving.</p><a class="contact-button" href="${profile.email ? `mailto:${escape(profile.email)}` : 'mailto:ghoshsatyaki860@gmail.com'}">START A CONVERSATION <span aria-hidden="true">↗</span></a><div class="contact-links">${social('GITHUB', profile.links.github)}${social('LINKEDIN', profile.links.linkedin)}${profile.email ? `<a href="mailto:${escape(profile.email)}">EMAIL <span aria-hidden="true">↗</span></a>` : ''}</div></div></section>
  </main><footer class="footer section-shell"><a class="brand-mark" href="#top">SG<span>.</span></a><span>© ${new Date().getFullYear()} ${escape(profile.name.toUpperCase())}</span><a href="#top">BACK TO TOP ↑</a></footer>`;

const menu = document.querySelector('.menu-toggle');
menu.addEventListener('click', () => { const open = document.body.classList.toggle('menu-open'); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); });
document.querySelectorAll('nav a').forEach(link => link.addEventListener('click', () => { document.body.classList.remove('menu-open'); menu.setAttribute('aria-expanded', 'false'); }));
if ('IntersectionObserver' in window) { const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); } }); }, { threshold: .08 }); document.querySelectorAll('.reveal').forEach(el => observer.observe(el)); } else document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
document.addEventListener('pointermove', event => { document.documentElement.style.setProperty('--mx', `${event.clientX}px`); document.documentElement.style.setProperty('--my', `${event.clientY}px`); }, { passive:true });
