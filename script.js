/* ==========================================================================
   JEEVIRAJ V — INTERACTIVE PORTFOLIO CONTROLLER
   ========================================================================== */

(() => {
  // ------------------------------------------------------------------------
  // 1. CINEMATIC PRELOADER (00 -> 100 counter)
  // ------------------------------------------------------------------------
  const preloader = document.getElementById('preloader');
  const counterEl = document.getElementById('preloaderCounter');
  const skipBtn = document.getElementById('preloaderSkip');
  let progress = 0;

  function dismissPreloader(instant = false) {
    if (!preloader) return;
    if (instant) {
      preloader.style.display = 'none';
      preloader.classList.add('done');
      return;
    }
    if (preloader.classList.contains('done')) return;
    preloader.classList.add('done');
    setTimeout(() => { preloader.style.display = 'none'; }, 480);
  }

  if (window.location.hash && window.location.hash !== '#home') {
    dismissPreloader(true);
  } else if (preloader && counterEl) {
    const timer = setInterval(() => {
      progress += Math.floor(Math.random() * 18) + 14;
      if (progress >= 100) {
        progress = 100;
        counterEl.textContent = '100';
        clearInterval(timer);
        setTimeout(() => dismissPreloader(false), 160);
      } else {
        counterEl.textContent = String(progress).padStart(2, '0');
      }
    }, 40);

    if (skipBtn) skipBtn.addEventListener('click', () => dismissPreloader(false));
    setTimeout(() => dismissPreloader(false), 1100);
  }

  // ------------------------------------------------------------------------
  // 2. FLOATING CRIMSON EMBER PARTICLES (Matching Video Background)
  // ------------------------------------------------------------------------
  const canvas = document.getElementById('emberCanvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let W = (canvas.width = window.innerWidth);
    let H = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    });

    const count = Math.min(72, Math.floor((W * H) / 22000));
    const embers = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2.4 + 0.6,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -(Math.random() * 0.45 + 0.12),
      alpha: Math.random() * 0.65 + 0.15,
      blur: Math.random() > 0.72
    }));

    function drawEmbers() {
      ctx.clearRect(0, 0, W, H);
      for (const p of embers) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = H + 10;
          p.x = Math.random() * W;
        }
        if (p.x < -10) p.x = W + 10;
        if (p.x > W + 10) p.x = -10;

        ctx.save();
        ctx.beginPath();
        if (p.blur) {
          const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 5);
          grad.addColorStop(0, `rgba(255, 40, 55, ${p.alpha})`);
          grad.addColorStop(1, 'rgba(255, 40, 55, 0)');
          ctx.fillStyle = grad;
          ctx.arc(p.x, p.y, p.r * 5, 0, Math.PI * 2);
        } else {
          ctx.fillStyle = `rgba(255, 70, 80, ${p.alpha})`;
          ctx.shadowColor = '#ff2a3c';
          ctx.shadowBlur = 8;
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        }
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(drawEmbers);
    }
    drawEmbers();
  }

  // Subtle Hero X-Beam Mouse Parallax
  const heroPanel = document.getElementById('heroPanel');
  const shardSvg = document.querySelector('.shard-x-svg');
  if (heroPanel && shardSvg) {
    heroPanel.addEventListener('mousemove', (e) => {
      const rect = heroPanel.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      shardSvg.style.transform = `translate(${x * -12}px, ${y * -10}px) scale(1.03)`;
    });
    heroPanel.addEventListener('mouseleave', () => {
      shardSvg.style.transform = 'translate(0, 0) scale(1)';
    });
  }

  // ------------------------------------------------------------------------
  // 3. PROJECTS DATA — 3D CAROUSEL & 6-CARD GRID (Includes CyberSec Toolkit)
  // ------------------------------------------------------------------------
  const projects = [
    {
      num: '01',
      tag: 'SECURITY SUITE • PYTHON • ML',
      title: 'CyberSec Toolkit',
      desc: 'All-in-one defensive operations platform with Explainable ML phishing detection, zero-knowledge breach audit, email MTA hop mapping, SSL/TLS grading, and REST APIs.',
      bullets: [
        'Explainable Machine Learning engine for phishing URL & payload scoring.',
        'Email MTA hop analyzer, server-side anti-quishing isolation & SSL/TLS grading.',
        'Multi-threaded network socket scanner, crypto utilities, Docker setup, and 35+ Pytest checks.'
      ],
      stack: ['Python 3.12', 'Flask 3.1', 'Explainable ML', 'Scapy', 'Docker', 'Pytest'],
      github: 'https://github.com/jeevicyber28/cybersec-toolkit',
      live: ''
    },
    {
      num: '02',
      tag: 'MINI SIEM • MITRE ATT&CK',
      title: 'Nightwatch SOC',
      desc: 'Lightweight SIEM & Incident Response platform automating log ingestion, ECS normalization, YAML detection rules, and stateful correlation.',
      bullets: [
        'Detects SSH Brute Force (T1110), Valid Account Compromise (T1078), SQLi (T1190), and PowerShell (T1059.001).',
        'Sliding-window threshold correlation engine paired with a live SOC command dashboard.',
        'Built-in safe Red Team synthetic telemetry generator with 100% free GitHub Pages live demo.'
      ],
      stack: ['Python', 'Flask', 'SQLite', 'YAML Rules', 'Chart.js', 'MITRE ATT&CK'],
      github: 'https://github.com/jeevicyber28/nightwatch-soc',
      live: 'https://jeevicyber28.github.io/nightwatch-soc/'
    },
    {
      num: '03',
      tag: 'ML NIDS • PACKET SNIFFING',
      title: 'AI-NIDS Intrusion Engine',
      desc: 'Machine learning network intrusion detection system classifying live Scapy wire traffic into NORMAL vs. ATTACK vectors in real time.',
      bullets: [
        'Trained Decision Tree & Random Forest models on NSL-KDD achieving >98% detection accuracy.',
        'Streams live packet metadata via Python FastAPI & WebSockets to a React/TypeScript dashboard.',
        'Stores classified network flows and threat alerts in persistent SQLite telemetry storage.'
      ],
      stack: ['Python', 'FastAPI', 'Scikit-learn', 'Scapy', 'React', 'TypeScript'],
      github: 'https://github.com/jeevicyber28/soc-nexus-ai-nids',
      live: ''
    },
    {
      num: '04',
      tag: 'FULL-STACK • YOLO VISION',
      title: 'HostelFix Campus Security',
      desc: 'Multi-role smart campus security & monitoring system with cryptographic QR gate passes and AI CCTV face & fire/smoke detection.',
      bullets: [
        '5-role RBAC architecture (Admin, Warden, Security, Student, Technician) backed by PostgreSQL & JWT.',
        'Cryptographically signed QR digital gate pass system preventing campus pass spoofing.',
        'Real-time YOLO + OpenCV CCTV pipeline paired with instant Telegram emergency alerting.'
      ],
      stack: ['Node.js', 'PostgreSQL', 'Python', 'YOLO', 'OpenCV', 'Socket.IO'],
      github: 'https://github.com/jeevicyber28',
      live: ''
    },
    {
      num: '05',
      tag: 'IJRES RESEARCH • THREAT INTEL',
      title: 'CyberGuard AI Research',
      desc: 'Peer-reviewed phishing detection research published in IJRES Vol. 16 Issue 2 combining NLP heuristics and behavioral URL profiling.',
      bullets: [
        'Dissects deceptive email headers, domain anomalies, and obfuscated URL vectors.',
        'Published officially in International Journal of Research in Engineering & Science (IJRES).',
        'High-precision threat classification capable of flagging zero-day spoofed portals.'
      ],
      stack: ['NLP', 'Python', 'Machine Learning', 'Threat Intel', 'IJRES'],
      github: 'https://github.com/jeevicyber28',
      live: ''
    },
    {
      num: '06',
      tag: 'SOC AUTOMATION • RAW SOCKETS',
      title: 'SOC Log & Packet Suite',
      desc: 'Low-level raw socket packet dissection and automated SIEM log parser mapping alerts directly to MITRE ATT&CK containment steps.',
      bullets: [
        'Low-level network sniffer extracting TCP/UDP payloads and suspicious anomalous bursts.',
        'Automated reconnaissance, port enumeration, and auth log brute-force detection pipeline.',
        'Modular Python CLI architecture designed for rapid Tier-1 SOC triage.'
      ],
      stack: ['Python', 'Raw Sockets', 'Linux', 'Bash', 'MITRE ATT&CK'],
      github: 'https://github.com/jeevicyber28/soc-log-analyzer',
      live: ''
    }
  ];

  const carouselTrack = document.getElementById('carouselTrack');
  const carouselDots = document.getElementById('carouselDots');
  const gridView = document.getElementById('projectsGridView');
  const carouselStage = document.getElementById('carouselStage');
  let currentIdx = 0;

  function renderCarousel() {
    if (!carouselTrack) return;
    carouselTrack.innerHTML = '';
    carouselDots.innerHTML = '';

    projects.forEach((proj, idx) => {
      const card = document.createElement('div');
      card.className = 'c-card' + (idx === currentIdx ? ' active' : '');
      card.innerHTML = `
        <div>
          <div class="c-card-top">
            <span class="c-tag">${proj.tag}</span>
            <span class="c-num">${proj.num}</span>
          </div>
          <h3 class="c-title">${proj.title}</h3>
          <p class="c-desc">${proj.desc}</p>
        </div>
        <div class="c-footer">
          <span class="c-stack">${proj.stack.slice(0, 3).join(' · ')}</span>
          <span class="c-open">Inspect Case Study ↗</span>
        </div>
      `;
      card.addEventListener('click', () => {
        if (idx === currentIdx) {
          openProjectModal(proj);
        } else {
          currentIdx = idx;
          updateCarouselPositions();
        }
      });
      carouselTrack.appendChild(card);

      const dot = document.createElement('button');
      dot.className = 'c-dot' + (idx === currentIdx ? ' active' : '');
      dot.ariaLabel = `Select ${proj.title}`;
      dot.addEventListener('click', () => {
        currentIdx = idx;
        updateCarouselPositions();
      });
      carouselDots.appendChild(dot);
    });

    updateCarouselPositions();
  }

  function updateCarouselPositions() {
    const cards = carouselTrack.querySelectorAll('.c-card');
    const dots = carouselDots.querySelectorAll('.c-dot');
    const total = cards.length;
    const isMobile = window.innerWidth < 680;
    const spreadX = isMobile ? 210 : 320;

    cards.forEach((card, i) => {
      let offset = i - currentIdx;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;

      const abs = Math.abs(offset);
      card.classList.toggle('active', offset === 0);

      if (abs > 2) {
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
        card.style.transform = `translateX(${offset * spreadX}px) scale(0.65)`;
        card.style.zIndex = '0';
      } else {
        const tx = offset * spreadX;
        const tz = -abs * 140;
        const ry = offset * -22;
        const scale = 1 - abs * 0.14;
        card.style.opacity = offset === 0 ? '1' : String(0.68 - abs * 0.18);
        card.style.pointerEvents = 'auto';
        card.style.transform = `translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${scale})`;
        card.style.zIndex = String(10 - abs);
      }
    });

    dots.forEach((d, i) => d.classList.toggle('active', i === currentIdx));
  }

  function renderProjectGrid() {
    if (!gridView) return;
    gridView.innerHTML = projects.map((p, idx) => `
      <div class="proj-grid-card" data-idx="${idx}">
        <div>
          <div class="c-card-top">
            <span class="c-tag">${p.tag}</span>
            <span class="c-num">${p.num}</span>
          </div>
          <h3 class="c-title">${p.title}</h3>
          <p class="c-desc">${p.desc}</p>
        </div>
        <div class="c-footer" style="margin-top:16px;">
          <span class="c-stack">${p.stack.slice(0, 3).join(' · ')}</span>
          <span class="c-open">Details ↗</span>
        </div>
      </div>
    `).join('');

    gridView.querySelectorAll('.proj-grid-card').forEach(el => {
      el.addEventListener('click', () => {
        openProjectModal(projects[Number(el.dataset.idx)]);
      });
    });
  }

  const prevBtn = document.getElementById('prevProjBtn');
  const nextBtn = document.getElementById('nextProjBtn');
  if (prevBtn) prevBtn.addEventListener('click', () => {
    currentIdx = (currentIdx - 1 + projects.length) % projects.length;
    updateCarouselPositions();
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    currentIdx = (currentIdx + 1) % projects.length;
    updateCarouselPositions();
  });

  window.addEventListener('resize', updateCarouselPositions);

  const viewSwitch = document.getElementById('projectViewSwitch');
  if (viewSwitch) {
    viewSwitch.querySelectorAll('.switch-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        viewSwitch.querySelectorAll('.switch-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const mode = btn.dataset.mode;
        if (mode === 'grid') {
          carouselStage.classList.add('hidden');
          gridView.classList.remove('hidden');
        } else {
          gridView.classList.add('hidden');
          carouselStage.classList.remove('hidden');
          updateCarouselPositions();
        }
      });
    });
  }

  renderCarousel();
  renderProjectGrid();

  // ------------------------------------------------------------------------
  // 4. PROJECT DETAILS MODAL
  // ------------------------------------------------------------------------
  const projectModal = document.getElementById('projectModal');
  const closeProjectModal = document.getElementById('closeProjectModal');

  function openProjectModal(proj) {
    document.getElementById('pmTag').textContent = proj.tag;
    document.getElementById('pmTitle').textContent = proj.title;
    document.getElementById('pmDesc').textContent = proj.desc;
    document.getElementById('pmBullets').innerHTML = proj.bullets.map(b => `<li>${b}</li>`).join('');
    document.getElementById('pmTech').innerHTML = proj.stack.map(s => `<span>${s}</span>`).join('');

    let actions = `<a href="${proj.github}" target="_blank" rel="noopener" class="primary">View on GitHub ↗</a>`;
    if (proj.live) {
      actions += `<a href="${proj.live}" target="_blank" rel="noopener" class="secondary">Launch Live Demo ↗</a>`;
    }
    document.getElementById('pmActions').innerHTML = actions;
    projectModal.classList.add('open');
  }

  if (closeProjectModal) closeProjectModal.addEventListener('click', () => projectModal.classList.remove('open'));
  if (projectModal) projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) projectModal.classList.remove('open');
  });

  // ------------------------------------------------------------------------
  // 5. CAPABILITIES ACCORDION (Video 0:13-0:15)
  // ------------------------------------------------------------------------
  document.querySelectorAll('.acc-item').forEach(item => {
    const header = item.querySelector('.acc-header');
    header.addEventListener('click', () => {
      const wasActive = item.classList.contains('active');
      document.querySelectorAll('.acc-item').forEach(i => i.classList.remove('active'));
      if (!wasActive) item.classList.add('active');
    });
  });

  // ------------------------------------------------------------------------
  // 6. SCROLL REVEAL & ANIMATED SKILL PROGRESS BARS
  // ------------------------------------------------------------------------
  const skillCards = document.querySelectorAll('.skill-card');
  skillCards.forEach(card => {
    const fill = card.querySelector('.skill-bar-fill');
    const lvl = card.dataset.level || 85;
    if (fill) fill.style.width = `${lvl}%`;
  });

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, { threshold: 0.05 });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
  }

  // ------------------------------------------------------------------------
  // 7. CREDENTIALS FILTERING & LIGHTBOX MODAL
  // ------------------------------------------------------------------------
  const certTabs = document.getElementById('certTabs');
  const certSearch = document.getElementById('certSearchInput');
  const certCards = document.querySelectorAll('.cert-card');
  let activeCat = 'all';

  function filterCerts() {
    const q = (certSearch ? certSearch.value : '').toLowerCase().trim();
    certCards.forEach(card => {
      const cat = card.dataset.cat || '';
      const txt = card.textContent.toLowerCase();
      const matchCat = activeCat === 'all' || cat.includes(activeCat);
      const matchQuery = !q || txt.includes(q);
      card.style.display = (matchCat && matchQuery) ? '' : 'none';
    });
  }

  if (certTabs) {
    certTabs.querySelectorAll('.cert-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        certTabs.querySelectorAll('.cert-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        activeCat = tab.dataset.filter;
        filterCerts();
      });
    });
  }
  if (certSearch) certSearch.addEventListener('input', filterCerts);

  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const closeLightbox = document.getElementById('closeLightbox');

  document.querySelectorAll('[data-lightbox-img]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      lightboxImg.src = el.dataset.lightboxImg;
      lightboxTitle.textContent = el.dataset.lightboxTitle || 'Credential Preview';
      lightboxModal.classList.add('open');
    });
  });

  if (closeLightbox) closeLightbox.addEventListener('click', () => lightboxModal.classList.remove('open'));
  if (lightboxModal) lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) lightboxModal.classList.remove('open');
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      projectModal.classList.remove('open');
      lightboxModal.classList.remove('open');
    }
  });

  // ------------------------------------------------------------------------
  // 8. MOBILE MENU, COPY BUTTONS & CONTACT FORM
  // ------------------------------------------------------------------------
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => mobileDrawer.classList.toggle('open'));
    mobileDrawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileDrawer.classList.remove('open'));
    });
  }

  const toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2600);
  }

  document.querySelectorAll('.quick-copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(btn.dataset.copy).then(() => {
        showToast(`Copied: ${btn.dataset.copy}`);
      });
    });
  });

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cName').value.trim();
      const email = document.getElementById('cEmail').value.trim();
      const msg = document.getElementById('cMsg').value.trim();
      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
      showToast('Opening your email client...');
      window.location.href = `mailto:jeevicyber28@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // Active Navbar highlight on scroll
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');
  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 160) {
        current = sec.id;
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });
})();
