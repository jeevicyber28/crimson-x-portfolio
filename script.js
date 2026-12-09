/* ==========================================================================
   JEEVIRAJ V — INTERACTIVE PORTFOLIO CONTROLLER
   ========================================================================== */

(() => {
  // ------------------------------------------------------------------------
  // 1. CINEMATIC GLITCH-SLICE PRELOADER (00 -> 100 -> Slice Glitch Reveal)
  // ------------------------------------------------------------------------
  const preloader = document.getElementById('preloader');
  const counterEl = document.getElementById('preloaderCounter');
  const skipBtn = document.getElementById('preloaderSkip');
  const heroPanelEl = document.getElementById('heroPanel');
  let progress = 0;
  let triggerHero3DEntry = () => {};
  let startStatCounters = () => {};

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function bindKeyboardActivation(el, handler) {
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler(e);
      }
    });
  }

  if (heroPanelEl && (!window.location.hash || window.location.hash === '#home')) {
    heroPanelEl.classList.add('pre-entry');
  }

  function revealHero3D() {
    if (heroPanelEl) {
      heroPanelEl.classList.remove('pre-entry');
      heroPanelEl.classList.add('entered');
    }
    triggerHero3DEntry();
    startStatCounters();
  }

  function dismissPreloader(instant = false) {
    if (!preloader) {
      revealHero3D();
      return;
    }
    if (instant) {
      preloader.style.display = 'none';
      preloader.classList.add('done');
      revealHero3D();
      return;
    }
    if (preloader.classList.contains('glitching') || preloader.classList.contains('done')) return;
    preloader.classList.add('glitching');
    setTimeout(() => {
      preloader.classList.add('done');
      revealHero3D();
      setTimeout(() => { preloader.style.display = 'none'; }, 420);
    }, 360);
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
        setTimeout(() => dismissPreloader(false), 140);
      } else {
        counterEl.textContent = String(progress).padStart(2, '0');
      }
    }, 40);

    if (skipBtn) skipBtn.addEventListener('click', () => dismissPreloader(false));
    setTimeout(() => dismissPreloader(false), 1150);
  }

  // ------------------------------------------------------------------------
  // 1B. SAKURA-RAIN FULL PORTFOLIO PETALS (npm install sakura-rain)
  // ------------------------------------------------------------------------
  if (typeof window.SakuraRain === 'function') {
    try {
      window.__sakuraRain = new window.SakuraRain({
        count: 72,
        speed: 0.92,
        wind: 0.25,
        size: [11, 23],
        colors: ['#ff2e43', '#ff5c77', '#ff8fa3', '#ffb7c9', '#dc2626'],
        opacity: [0.48, 0.88],
        zIndex: 45,
        interactive: true,
        respectReducedMotion: true,
        autoStart: true
      });
    } catch (err) {
      console.warn('SakuraRain init fallback:', err);
    }
  }

  // ------------------------------------------------------------------------
  // 2. MINIMAL SUBTLE AMBIENT DUST (Clean Dark Canvas — Zero Background Clutter)
  // ------------------------------------------------------------------------
  const threeCanvas = document.getElementById('threeBg');
  if (threeCanvas && typeof THREE !== 'undefined') {
    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(58, window.innerWidth / window.innerHeight, 0.1, 150);
      camera.position.set(0, 0, 28);

      const renderer = new THREE.WebGLRenderer({ canvas: threeCanvas, alpha: true, antialias: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);

      const glowC = document.createElement('canvas');
      glowC.width = 32; glowC.height = 32;
      const gCtx = glowC.getContext('2d');
      const grad = gCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
      grad.addColorStop(0, 'rgba(255, 65, 80, 0.8)');
      grad.addColorStop(1, 'rgba(180, 10, 20, 0)');
      gCtx.fillStyle = grad;
      gCtx.fillRect(0, 0, 32, 32);
      const emberTex = new THREE.CanvasTexture(glowC);

      const pCount = 260;
      const pPos = new Float32Array(pCount * 3);
      const pVel = new Float32Array(pCount);
      for (let i = 0; i < pCount; i++) {
        pPos[i * 3] = (Math.random() - 0.5) * 90;
        pPos[i * 3 + 1] = (Math.random() - 0.5) * 65;
        pPos[i * 3 + 2] = (Math.random() - 0.5) * 45;
        pVel[i] = 0.012 + Math.random() * 0.025;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({
        size: 0.65,
        map: emberTex,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        opacity: 0.45
      });
      const particles = new THREE.Points(pGeo, pMat);
      scene.add(particles);

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });

      function animateMinimalBg() {
        const attr = pGeo.getAttribute('position');
        for (let i = 0; i < pCount; i++) {
          let py = attr.getY(i) + pVel[i];
          if (py > 32) py = -32;
          attr.setY(i, py);
        }
        attr.needsUpdate = true;
        renderer.render(scene, camera);
        requestAnimationFrame(animateMinimalBg);
      }
      animateMinimalBg();
    } catch (err) {
      console.warn('WebGL fallback:', err);
    }
  }

  // ------------------------------------------------------------------------
  // 2B. HERO CENTER 4-PART SPLIT 3D SQUARE ASSEMBLY (Separate -> Join)
  // ------------------------------------------------------------------------
  const hero3dCanvas = document.getElementById('hero3dCanvas');
  if (hero3dCanvas && heroPanelEl && typeof THREE !== 'undefined') {
    try {
      const hScene = new THREE.Scene();
      const hw = heroPanelEl.clientWidth || 1200;
      const hh = heroPanelEl.clientHeight || 520;
      const hCam = new THREE.PerspectiveCamera(45, hw / hh, 0.1, 100);
      hCam.position.set(0, 0, 14);

      const hRenderer = new THREE.WebGLRenderer({ canvas: hero3dCanvas, alpha: true, antialias: true });
      hRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      hRenderer.setSize(hw, hh);

      // Lighting
      hScene.add(new THREE.AmbientLight(0x2a0508, 1.6));
      const pLight1 = new THREE.PointLight(0xff2a3c, 6.0, 35);
      pLight1.position.set(4, 4, 8);
      hScene.add(pLight1);

      const pLight2 = new THREE.PointLight(0xff6b7a, 3.5, 30);
      pLight2.position.set(-5, -4, 6);
      hScene.add(pLight2);

      // Assembly group placed right at X-intersection center
      const squareGroup = new THREE.Group();
      const desktopOffset = hw > 980 ? 0.5 : 0;
      squareGroup.position.set(desktopOffset, 0.1, -18);

      // Glowing Crimson Energy Core hidden inside when joined, revealed when 4 parts separate
      const coreMesh = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.68, 0),
        new THREE.MeshBasicMaterial({ color: 0xff2e43, wireframe: true, transparent: true, opacity: 0.9 })
      );
      squareGroup.add(coreMesh);

      const coreGlow = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.55, 0.55),
        new THREE.MeshStandardMaterial({ color: 0xff2e43, emissive: 0xff1e34, emissiveIntensity: 2.2 })
      );
      squareGroup.add(coreGlow);

      // 4 Separate 3D Square Quadrants (Larger, Bolder, Faster Snap-Join)
      const blockGeo = new THREE.BoxGeometry(1.78, 1.78, 0.62);
      const edgeGeo = new THREE.EdgesGeometry(blockGeo);
      const blockMat = new THREE.MeshStandardMaterial({
        color: 0x24060a,
        metalness: 0.82,
        roughness: 0.14,
        emissive: 0x6e0814,
        emissiveIntensity: 1.05
      });
      const edgeMat = new THREE.LineBasicMaterial({ color: 0xff455a, transparent: true, opacity: 1.0 });
      const innerFaceGeo = new THREE.BoxGeometry(1.36, 1.36, 0.64);
      const innerFaceMat = new THREE.MeshBasicMaterial({ color: 0xff2e43, wireframe: true, transparent: true, opacity: 0.34 });

      // Tight joined coordinates (±0.93)
      const quadCoords = [
        { bx: -0.93, by:  0.93, sx: -1, sy:  1, rz:  0.32 },
        { bx:  0.93, by:  0.93, sx:  1, sy:  1, rz: -0.32 },
        { bx: -0.93, by: -0.93, sx: -1, sy: -1, rz: -0.32 },
        { bx:  0.93, by: -0.93, sx:  1, sy: -1, rz:  0.32 }
      ];

      const quadrants = quadCoords.map((q) => {
        const qGrp = new THREE.Group();
        qGrp.add(new THREE.Mesh(blockGeo, blockMat));
        qGrp.add(new THREE.LineSegments(edgeGeo, edgeMat));
        qGrp.add(new THREE.Mesh(innerFaceGeo, innerFaceMat));
        qGrp.position.set(q.bx, q.by, 0);
        squareGroup.add(qGrp);
        return { grp: qGrp, ...q };
      });

      // Outer faint framing square ring
      const frameGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(4.0, 4.0, 0.12));
      const outerFrame = new THREE.LineSegments(
        frameGeo,
        new THREE.LineBasicMaterial({ color: 0xef233c, transparent: true, opacity: 0.35 })
      );
      outerFrame.position.z = -0.35;
      squareGroup.add(outerFrame);

      hScene.add(squareGroup);

      let targetZ = 0;
      let entrySep = 2.2; // Starts separated on entry and snaps smoothly together!
      let clickExplode = 0;
      let isHover = false;
      let hMouseX = 0, hMouseY = 0;

      triggerHero3DEntry = () => {
        squareGroup.position.z = -14;
        targetZ = 0;
        entrySep = 2.4;
      };

      heroPanelEl.addEventListener('mouseenter', () => { isHover = true; });
      heroPanelEl.addEventListener('mouseleave', () => { isHover = false; });
      heroPanelEl.addEventListener('mousemove', (e) => {
        const r = heroPanelEl.getBoundingClientRect();
        hMouseX = ((e.clientX - r.left) / r.width - 0.5) * 2;
        hMouseY = ((e.clientY - r.top) / r.height - 0.5) * 2;
      });
      heroPanelEl.addEventListener('click', () => {
        clickExplode = 1.65; // Explodes 4 parts apart in 3D then snaps back together!
      });

      window.addEventListener('resize', () => {
        const nw = heroPanelEl.clientWidth || 1200;
        const nh = heroPanelEl.clientHeight || 520;
        hCam.aspect = nw / nh;
        hCam.updateProjectionMatrix();
        hRenderer.setSize(nw, nh);
        squareGroup.position.x = nw > 980 ? 0.5 : 0;
      });

      const hClock = new THREE.Clock();
      function animateHero3D() {
        const dt = hClock.getElapsedTime();

        // Decay entry separation & click burst cleanly back to joined state
        entrySep *= 0.92;
        clickExplode *= 0.93;

        // Smooth periodic separate -> hold joined -> separate -> join wave
        // Wave stays joined ~50% of time and cleanly separates the 4 parts ~50% of time
        const rawWave = Math.sin(dt * 1.15);
        const cycleSep = Math.max(0, rawWave) * 0.72;
        const hoverSep = isHover ? 0.25 : 0;
        const sep = entrySep + clickExplode + cycleSep + hoverSep;

        // Position & 3D tilt of whole split-square assembly
        squareGroup.position.z += (targetZ - squareGroup.position.z) * 0.085;
        squareGroup.position.y = 0.1 + Math.sin(dt * 1.3) * 0.08;

        const targetRotY = (isHover ? hMouseX * 0.55 : Math.sin(dt * 0.55) * 0.26);
        const targetRotX = (isHover ? -hMouseY * 0.4 : Math.cos(dt * 0.45) * 0.18);
        squareGroup.rotation.y += (targetRotY - squareGroup.rotation.y) * 0.06;
        squareGroup.rotation.x += (targetRotX - squareGroup.rotation.x) * 0.06;
        squareGroup.rotation.z = Math.sin(dt * 0.35) * 0.08;

        // Move each of the 4 square quadrants separately and rotate slightly when parted
        quadrants.forEach((q, idx) => {
          const zShift = (idx % 2 === 0 ? 1 : -1) * sep * 0.42;
          q.grp.position.x = q.bx + q.sx * sep;
          q.grp.position.y = q.by + q.sy * sep;
          q.grp.position.z = zShift;
          q.grp.rotation.z = q.rz * Math.min(1.5, sep * 0.8);
          q.grp.rotation.x = q.sy * Math.min(0.6, sep * 0.35);
          q.grp.rotation.y = q.sx * Math.min(0.6, sep * 0.35);
        });

        // Inner core glow spins faster when square parts open
        coreMesh.rotation.y = dt * (0.9 + sep);
        coreMesh.rotation.x = dt * 0.6;
        coreGlow.rotation.y = -dt * 1.1;
        coreGlow.scale.setScalar(0.75 + Math.min(0.65, sep * 0.45));
        outerFrame.rotation.z = -dt * 0.25;

        hRenderer.render(hScene, hCam);
        requestAnimationFrame(animateHero3D);
      }
      animateHero3D();
    } catch (err) {
      console.warn('Hero 3D fallback:', err);
    }
  }

  // True 3D Multi-Layer Hero Tilt & Card Specular Tracking
  const heroPanel = document.getElementById('heroPanel');
  const shardSvg = document.querySelector('.shard-x-svg');
  if (heroPanel) {
    heroPanel.addEventListener('mousemove', (e) => {
      const rect = heroPanel.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const rx = (ny - 0.5) * -7;
      const ry = (nx - 0.5) * 9;
      heroPanel.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
      heroPanel.style.setProperty('--mx', `${nx * 100}%`);
      heroPanel.style.setProperty('--my', `${ny * 100}%`);
      if (shardSvg) {
        shardSvg.style.transform = `translateZ(14px) translate(${(nx - 0.5) * -18}px, ${(ny - 0.5) * -14}px) scale(1.03)`;
      }
    });
    heroPanel.addEventListener('mouseleave', () => {
      heroPanel.style.transform = 'rotateX(0deg) rotateY(0deg)';
      if (shardSvg) shardSvg.style.transform = 'translateZ(14px) translate(0, 0) scale(1)';
    });
  }

  // 3D Tilt for Hanging Portrait Frame & Stat/Honor Cards
  const hangingStage = document.querySelector('.hanging-stage');
  if (hangingStage) {
    hangingStage.addEventListener('mousemove', (e) => {
      const r = hangingStage.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -14;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 16;
      hangingStage.style.animationPlayState = 'paused';
      hangingStage.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
    });
    hangingStage.addEventListener('mouseleave', () => {
      hangingStage.style.transform = '';
      hangingStage.style.animationPlayState = 'running';
    });
  }

  document.querySelectorAll('.stat-box, .honor-card, .skill-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -7;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
      card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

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
  let dragOffsetPx = 0;
  let isDragging = false;
  let startX = 0;
  let hasDragged = false;

  if (carouselStage && !carouselStage.querySelector('.swipe-hint')) {
    const hint = document.createElement('div');
    hint.className = 'swipe-hint';
    hint.textContent = '← SWIPE OR DRAG IN 3D TO EXPLORE →';
    carouselStage.appendChild(hint);
  }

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
            <span class="c-tag">${escapeHtml(proj.tag)}</span>
            <span class="c-num">${escapeHtml(proj.num)}</span>
          </div>
          <h3 class="c-title">${escapeHtml(proj.title)}</h3>
          <p class="c-desc">${escapeHtml(proj.desc)}</p>
        </div>
        <div class="c-footer">
          <span class="c-stack">${escapeHtml(proj.stack.slice(0, 3).join(' · '))}</span>
          <span class="c-open">Inspect Case Study ↗</span>
        </div>
      `;
      const activateCard = () => {
        if (hasDragged) return;
        if (idx === currentIdx) {
          openProjectModal(proj);
        } else {
          currentIdx = idx;
          updateCarouselPositions();
        }
      };
      card.addEventListener('click', activateCard);
      bindKeyboardActivation(card, activateCard);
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
    const fractionalShift = dragOffsetPx / spreadX;

    cards.forEach((card, i) => {
      let offset = i - currentIdx;
      if (offset > total / 2) offset -= total;
      if (offset < -total / 2) offset += total;
      const liveOffset = offset + fractionalShift;
      const abs = Math.abs(liveOffset);

      card.classList.toggle('active', Math.abs(offset) === 0 && !isDragging);

      if (abs > 2.4) {
        card.style.opacity = '0';
        card.style.pointerEvents = 'none';
        card.style.transform = `translateX(${liveOffset * spreadX}px) scale(0.65)`;
        card.style.zIndex = '0';
      } else {
        const tx = liveOffset * spreadX;
        const tz = -abs * 145;
        const ry = liveOffset * -24;
        const rx = isDragging ? Math.min(8, Math.abs(fractionalShift) * 6) : 0;
        const scale = Math.max(0.65, 1 - abs * 0.14);
        card.style.opacity = String(Math.max(0.12, 1 - abs * 0.34));
        card.style.pointerEvents = 'auto';
        card.style.transform = `translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) rotateX(${rx}deg) scale(${scale})`;
        card.style.zIndex = String(Math.round(20 - abs * 4));
      }
    });

    dots.forEach((d, i) => d.classList.toggle('active', i === currentIdx));
  }

  // Interactive Pointer / Touch Swipe & Trackpad Wheel for 3D Carousel
  if (carouselStage) {
    const startDrag = (clientX) => {
      isDragging = true;
      hasDragged = false;
      startX = clientX;
      dragOffsetPx = 0;
      carouselStage.classList.add('dragging');
    };
    const moveDrag = (clientX) => {
      if (!isDragging) return;
      dragOffsetPx = clientX - startX;
      if (Math.abs(dragOffsetPx) > 8) hasDragged = true;
      updateCarouselPositions();
    };
    const endDrag = () => {
      if (!isDragging) return;
      isDragging = false;
      carouselStage.classList.remove('dragging');
      if (dragOffsetPx < -60) {
        currentIdx = (currentIdx + 1) % projects.length;
      } else if (dragOffsetPx > 60) {
        currentIdx = (currentIdx - 1 + projects.length) % projects.length;
      }
      dragOffsetPx = 0;
      updateCarouselPositions();
      setTimeout(() => { hasDragged = false; }, 60);
    };

    carouselStage.addEventListener('mousedown', (e) => {
      if (e.target.closest('.carousel-nav') || e.target.closest('.c-dot')) return;
      startDrag(e.clientX);
    });
    window.addEventListener('mousemove', (e) => moveDrag(e.clientX));
    window.addEventListener('mouseup', endDrag);

    carouselStage.addEventListener('touchstart', (e) => {
      if (e.touches.length) startDrag(e.touches[0].clientX);
    }, { passive: true });
    carouselStage.addEventListener('touchmove', (e) => {
      if (e.touches.length) moveDrag(e.touches[0].clientX);
    }, { passive: true });
    carouselStage.addEventListener('touchend', endDrag);

    let wheelLock = false;
    carouselStage.addEventListener('wheel', (e) => {
      if (Math.abs(e.deltaX) > 18 && !wheelLock) {
        e.preventDefault();
        wheelLock = true;
        currentIdx = e.deltaX > 0
          ? (currentIdx + 1) % projects.length
          : (currentIdx - 1 + projects.length) % projects.length;
        updateCarouselPositions();
        setTimeout(() => { wheelLock = false; }, 320);
      }
    }, { passive: false });
  }

  function renderProjectGrid() {
    if (!gridView) return;
    gridView.innerHTML = projects.map((p, idx) => `
      <div class="proj-grid-card" data-idx="${idx}">
        <div>
          <div class="c-card-top">
            <span class="c-tag">${escapeHtml(p.tag)}</span>
            <span class="c-num">${escapeHtml(p.num)}</span>
          </div>
          <h3 class="c-title">${escapeHtml(p.title)}</h3>
          <p class="c-desc">${escapeHtml(p.desc)}</p>
        </div>
        <div class="c-footer" style="margin-top:16px;">
          <span class="c-stack">${escapeHtml(p.stack.slice(0, 3).join(' · '))}</span>
          <span class="c-open">Details ↗</span>
        </div>
      </div>
    `).join('');

    gridView.querySelectorAll('.proj-grid-card').forEach(el => {
      const openGridCard = () => openProjectModal(projects[Number(el.dataset.idx)]);
      el.addEventListener('click', openGridCard);
      bindKeyboardActivation(el, openGridCard);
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
    document.getElementById('pmBullets').innerHTML = proj.bullets.map(b => `<li>${escapeHtml(b)}</li>`).join('');
    document.getElementById('pmTech').innerHTML = proj.stack.map(s => `<span>${escapeHtml(s)}</span>`).join('');

    let actions = `<a href="${escapeHtml(proj.github)}" target="_blank" rel="noopener noreferrer" class="primary">View on GitHub ↗</a>`;
    if (proj.live) {
      actions += `<a href="${escapeHtml(proj.live)}" target="_blank" rel="noopener noreferrer" class="secondary">Launch Live Demo ↗</a>`;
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
    const allTab = certTabs.querySelector('[data-filter="all"]');
    if (allTab) allTab.textContent = `All Credentials (${certCards.length})`;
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
    const openLightbox = (e) => {
      if (e) e.preventDefault();
      lightboxImg.src = el.dataset.lightboxImg;
      lightboxTitle.textContent = el.dataset.lightboxTitle || 'Credential Preview';
      lightboxModal.classList.add('open');
    };
    el.addEventListener('click', openLightbox);
    bindKeyboardActivation(el, openLightbox);
  });

  if (closeLightbox) closeLightbox.addEventListener('click', () => lightboxModal.classList.remove('open'));
  if (lightboxModal) lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) lightboxModal.classList.remove('open');
  });

  // ------------------------------------------------------------------------
  // 8. MOBILE MENU, COPY BUTTONS & CONTACT FORM
  // ------------------------------------------------------------------------
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  function setMobileDrawer(open) {
    if (!mobileBtn || !mobileDrawer) return;
    mobileDrawer.classList.toggle('open', open);
    mobileBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  if (mobileBtn && mobileDrawer) {
    mobileBtn.addEventListener('click', () => setMobileDrawer(!mobileDrawer.classList.contains('open')));
    mobileDrawer.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => setMobileDrawer(false));
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (projectModal) projectModal.classList.remove('open');
      if (lightboxModal) lightboxModal.classList.remove('open');
      setMobileDrawer(false);
    }
  });

  const toast = document.getElementById('toast');
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2600);
  }

  async function copyTextWithFallback(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    if (!ok) throw new Error('Clipboard copy failed');
  }

  document.querySelectorAll('.quick-copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      copyTextWithFallback(btn.dataset.copy)
        .then(() => showToast(`Copied: ${btn.dataset.copy}`))
        .catch(() => showToast('Copy unavailable in this browser context'));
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

  // ------------------------------------------------------------------------
  // 2C. FOREGROUND HERO KINETIC TEXT TICKER & ANIMATED STAT COUNTERS
  // ------------------------------------------------------------------------
  const roleEl = document.querySelector('.hero-role');
  if (roleEl) {
    const roles = [
      'SOC & DFIR SPECIALIST  |  ETHICAL HACKER',
      'PENETRATION TESTER  |  TEAM BITBR34KERS',
      'AI & LLM SECURITY  |  CLLMSE CERTIFIED',
      'PYTHON AUTOMATION  |  MITRE ATT&CK'
    ];
    let rIdx = 0;
    setInterval(() => {
      roleEl.classList.add('switching');
      setTimeout(() => {
        rIdx = (rIdx + 1) % roles.length;
        roleEl.textContent = roles[rIdx];
        roleEl.classList.remove('switching');
      }, 280);
    }, 3200);
  }

  // Animated Stat Numbers Count-Up (starts once hero is revealed after preloader)
  let countersStarted = false;
  startStatCounters = () => {
    if (countersStarted) return;
    countersStarted = true;
    document.querySelectorAll('.stat-num').forEach((el) => {
      const rawText = el.textContent.trim();
      const hasPlus = rawText.includes('+');
      const numVal = parseFloat(rawText.replace('+', ''));
      const isFloat = rawText.includes('.');
      const padZero = rawText.startsWith('0') && !isFloat;
      if (isNaN(numVal)) return;

      let current = 0;
      const steps = 28;
      const inc = numVal / steps;
      const iv = setInterval(() => {
        current += inc;
        if (current >= numVal) {
          current = numVal;
          clearInterval(iv);
        }
        const formatted = isFloat
          ? current.toFixed(2)
          : (padZero ? String(Math.round(current)).padStart(2, '0') : String(Math.round(current)));
        el.innerHTML = formatted + (hasPlus ? '<span class="text-red">+</span>' : '');
      }, 35);
    });
  };
  if (preloader && (preloader.classList.contains('done') || preloader.style.display === 'none')) {
    startStatCounters();
  }

  // Keyboard Left/Right Arrow support for Projects 3D Carousel (skip inside inputs/modals)
  document.addEventListener('keydown', (e) => {
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if ((projectModal && projectModal.classList.contains('open')) ||
        (lightboxModal && lightboxModal.classList.contains('open'))) return;
    if (e.key === 'ArrowRight') {
      currentIdx = (currentIdx + 1) % projects.length;
      updateCarouselPositions();
    } else if (e.key === 'ArrowLeft') {
      currentIdx = (currentIdx - 1 + projects.length) % projects.length;
      updateCarouselPositions();
    }
  });

  // Active Navbar highlight & 3D Scroll Depth Motion across sections
  const sections = document.querySelectorAll('section[id]');
  const scroll3DBlocks = document.querySelectorAll('.section-block, .about-card, .acc-item, .certs-panel, .contact-stack');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateScroll3D() {
    const vh = window.innerHeight || 900;
    const centerY = vh * 0.52;

    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 160) {
        const activeId = sec.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
        });
      }
    });

    scroll3DBlocks.forEach(el => {
      const rect = el.getBoundingClientRect();
      // Compute normalized offset from viewport center (-1 above, 0 centered, +1 below)
      const elCenter = rect.top + rect.height * 0.5;
      const dist = (elCenter - centerY) / vh;
      const clamped = Math.max(-1.2, Math.min(1.2, dist));

      // Keep centered sections completely flat & crisp (deadzone ±0.28)
      if (Math.abs(clamped) < 0.28) {
        el.style.transform = 'perspective(1400px) rotateX(0deg) translateZ(0px) scale(1)';
      } else {
        const tilt = (clamped - Math.sign(clamped) * 0.28) * -8.5;
        const depth = Math.abs(clamped - Math.sign(clamped) * 0.28) * -45;
        const sc = Math.max(0.94, 1 - Math.abs(clamped - Math.sign(clamped) * 0.28) * 0.05);
        el.style.transform = `perspective(1400px) rotateX(${tilt.toFixed(2)}deg) translateZ(${depth.toFixed(1)}px) scale(${sc.toFixed(3)})`;
      }
    });
  }

  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      scrollTicking = true;
      requestAnimationFrame(() => {
        updateScroll3D();
        scrollTicking = false;
      });
    }
  }, { passive: true });
  updateScroll3D();
})();
